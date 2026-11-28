import { Article, TopicPreview, Category } from "../types";
import { STATIC_TOPICS } from "../constants";
import { getOfflineTopic, toArticleFromOffline } from './offlineTopics';
import { enrichArticleMetadata, getCanonicalTopicId, getImageSeed } from './knowledge';
import { isLocalAIReady, generateLocalArticle } from './localAIService';
import { getDynamicCurriculumNote, loadLessonLibrary } from './curriculumNotes';

const nasaApiKey = process.env.NEXT_PUBLIC_NASA_API_KEY || process.env.NASA_API_KEY || 'DEMO_KEY';

// Lazy-initialize the Gemini client so module import doesn't throw during
// static prerendering when the API key env var isn't available at build time.

// Image and content cache to avoid repeated API calls
const imageCache = new Map<string, string>();
const imageListCache = new Map<string, string[]>();
const contentCache = new Map<string, Article>();

/** Optional server features, fetched once per page load. */
let capabilitiesPromise: Promise<{ articleGeneration: boolean; articleRepository: boolean }> | null = null;
const getCapabilities = () => {
  if (!capabilitiesPromise) {
    capabilitiesPromise = fetch('/api/system/capabilities', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((c) => ({ articleGeneration: Boolean(c?.articleGeneration), articleRepository: Boolean(c?.articleRepository) }))
      .catch(() => ({ articleGeneration: false, articleRepository: false }));
  }
  return capabilitiesPromise;
};

/** After the AI service fails or times out, skip it for 10 minutes (go straight to summaries). */
const AI_COOLDOWN_KEY = 'tb-ai-cooldown-until';
const isAiCoolingDown = () => {
  try {
    return Date.now() < Number(sessionStorage.getItem(AI_COOLDOWN_KEY) || 0);
  } catch {
    return false;
  }
};
const startAiCooldown = () => {
  try {
    sessionStorage.setItem(AI_COOLDOWN_KEY, String(Date.now() + 10 * 60 * 1000));
  } catch {
    /* storage unavailable */
  }
};

/** Development-only diagnostics (silent in production builds). */
const debugLog = (...args: unknown[]) => {
  if (process.env.NODE_ENV !== 'production') console.debug(...args);
};

/**
 * Polite Wikipedia/Wikimedia fetch: at most 3 requests in flight, identical requests
 * share one network call, successful responses are cached for the session, and after
 * an HTTP 429 the app backs off for a minute instead of hammering the API.
 */
const WIKI_MAX_CONCURRENT = 5;
const WIKI_CACHE_PREFIX = 'tb-wiki:';
let wikiActive = 0;
let wikiCooldownUntil = 0;
const wikiQueue: Array<() => void> = [];
const wikiInFlight = new Map<string, Promise<{ status: number; body: string }>>();

const runWikiSlot = <T,>(task: () => Promise<T>): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    const start = () => {
      wikiActive++;
      task().then(resolve, reject).finally(() => {
        wikiActive--;
        wikiQueue.shift()?.();
      });
    };
    if (wikiActive < WIKI_MAX_CONCURRENT) start();
    else wikiQueue.push(start);
  });

const wikiFetch = async (url: string): Promise<Response> => {
  const asResponse = (status: number, body: string) =>
    new Response(body, { status, headers: { 'Content-Type': 'application/json' } });

  try {
    const cached = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(WIKI_CACHE_PREFIX + url) : null;
    if (cached !== null) return asResponse(200, cached);
  } catch {
    /* storage unavailable */
  }
  if (Date.now() < wikiCooldownUntil) return asResponse(429, '{}');

  let pending = wikiInFlight.get(url);
  if (!pending) {
    pending = runWikiSlot(async () => {
      const response = await fetch(url);
      const body = await response.text();
      if (response.status === 429) wikiCooldownUntil = Date.now() + 60_000;
      if (response.ok) {
        try {
          sessionStorage.setItem(WIKI_CACHE_PREFIX + url, body);
        } catch {
          /* quota exceeded: skip caching */
        }
      }
      return { status: response.status, body };
    }).finally(() => wikiInFlight.delete(url));
    wikiInFlight.set(url, pending);
  }
  const { status, body } = await pending;
  return asResponse(status, body);
};

const SPACE_TOPIC_KEYWORDS = [
  'space',
  'astronomy',
  'nasa',
  'solar system',
  'planet',
  'earth',
  'moon',
  'sun',
  'star',
  'galaxy',
  'galaxies',
  'astronaut',
  'constellation',
  'eclipse',
  'light year',
  'big bang',
  'nebula',
  'comet',
  'asteroid',
  'meteor',
  'orbit',
  'satellite',
  'telescope',
  'cosmos',
  'universe',
  'black hole',
  'milky way',
  'jupiter',
  'saturn',
  'mars',
  'venus',
  'mercury',
  'uranus',
  'neptune',
  'pluto',
  'exoplanet',
  'rover',
  'apollo',
  'iss',
  'international space station',
  'rocket',
];

// Whole-word matching: "Starfish", "Sunflower", "Earthworm" or "Mission" are NOT space topics.
const SPACE_TOPIC_PATTERNS = SPACE_TOPIC_KEYWORDS.map(
  (keyword) => new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(s|es)?\\b`, 'i')
);
// Ambiguous words that only mean space when paired with another space word.
const AMBIGUOUS_SPACE_WORDS = new Set(['earth', 'mercury', 'star', 'sun', 'iss', 'rocket', 'apollo', 'rover']);
const isSpaceAstronomyTopic = (topic: string): boolean => {
  const hits = SPACE_TOPIC_KEYWORDS.filter((_, i) => SPACE_TOPIC_PATTERNS[i].test(topic));
  if (hits.length === 0) return false;
  if (hits.some((keyword) => !AMBIGUOUS_SPACE_WORDS.has(keyword))) return true;
  // "The Sun", "Stars", "Earth" alone are space topics; "Sun Bear" or "Rocket Science History" are not.
  return /^(the\s+)?(sun|stars?|earth|mercury \(planet\))$/i.test(topic.trim());
};

const SPACE_QUERY_NORMALIZATION: Record<string, string> = {
  'natural satellite': 'Moon',
  'satellite': 'Moon',
  'moons': 'Moon',
};

const normalizeSpaceQuery = (query: string): string => {
  const normalized = query.trim().toLowerCase();
  return SPACE_QUERY_NORMALIZATION[normalized] || query.trim();
};

const fetchNasaImageCandidates = async (query: string, limit: number): Promise<string[]> => {
  try {
    const response = await fetch(
      `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`
    );
    if (!response.ok) return [];

    const data = await response.json();
    const items = data?.collection?.items || [];
    const results: string[] = [];
    const seen = new Set<string>();

    for (const item of items) {
      const links = Array.isArray(item?.links) ? item.links : [];
      const imageHref = links.find((link: { href?: string; render?: string }) => link?.href && (link?.render === 'image' || !link?.render))?.href;
      if (!imageHref || seen.has(imageHref)) continue;
      seen.add(imageHref);
      results.push(imageHref);
      if (results.length >= limit) break;
    }

    return results;
  } catch (error) {
    console.warn('[NASA Images] search error:', error);
    return [];
  }
};

const fetchBestNasaExtract = async (
  preferredQuery: string,
  fallbackQuery: string
): Promise<{ extract: string; resolvedTitle: string } | null> => {
  const normalizedPreferred = normalizeSpaceQuery(preferredQuery);
  const normalizedFallback = normalizeSpaceQuery(fallbackQuery);
  const queries = uniqueNonEmpty([
    normalizedPreferred,
    normalizedFallback,
    preferredQuery,
    fallbackQuery,
    `${normalizedPreferred} NASA`,
    `${normalizedPreferred} astronomy`,
  ]);

  let apodSnippet = '';
  try {
    const apodResponse = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${encodeURIComponent(nasaApiKey)}`
    );
    if (apodResponse.ok) {
      const apodData = await apodResponse.json();
      if (apodData?.explanation) {
        apodSnippet = `Astronomy Picture of the Day (${apodData?.date || 'recent'}): ${String(apodData.explanation)
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 900)}`;
      }
    }
  } catch (apodError) {
    console.warn('[NASA APOD] error:', apodError);
  }

  const snippets: string[] = [];
  let resolvedTitle = normalizedPreferred || preferredQuery;

  for (const query of queries) {
    try {
      const response = await fetch(
        `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`
      );
      if (!response.ok) continue;

      const data = await response.json();
      const items = Array.isArray(data?.collection?.items) ? data.collection.items : [];
      if (items.length > 0) {
        resolvedTitle = query;
      }

      for (const item of items.slice(0, 4)) {
        const metadata = item?.data?.[0];
        const title = metadata?.title || '';
        const description = metadata?.description || '';
        if (!title && !description) continue;
        const trimmedDescription = String(description).replace(/\s+/g, ' ').trim().slice(0, 500);
        snippets.push(`${title}: ${trimmedDescription}`.trim());
      }
    } catch (error) {
      console.warn('[NASA Content] search error:', error);
    }
  }

  const extract = uniqueNonEmpty([...snippets, apodSnippet]).join('\n\n');
  if (extract.length >= 120) {
    return {
      extract,
      resolvedTitle,
    };
  }

  return null;
};

// Map friendly topic names to Wikipedia article names for better image results
const TOPIC_TO_WIKIPEDIA_MAP: Record<string, string> = {
  // Topics whose plain names find the wrong page or picture
  "How Computers Work": "Computer",
  "Computer Networks": "Computer network",
  "Computer History": "History of computing hardware",
  "Dog Family": "Canidae",
  "Cat Family": "Felidae",
  "Windows": "Microsoft Windows",
  // Animals
  "Mammals": "Mammal",
  "The Big Five": "Big Five game",
  "Birds": "Bird",
  "Chicken": "Chicken (bird)",
  "Turkey": "Turkey (bird)",
  "Ducks": "Duck",
  "Penguins": "Penguin",
  "Flamingos": "Flamingo",
  "Parrots": "Parrot",
  "Owls": "Owl",
  "Eagles": "Eagle",
  "Hawks": "Hawk",
  "Pigeons": "Columbidae",
  "Reptiles & Amphibians": "Reptile",
  "Ocean Giants": "Whale",
  "Rainforest Critters": "Rainforest",
  "Baby Animals": "Infant",
  "Insects & Bugs": "Insect",
  "Super Fast Animals": "Cheetah",
  "Endangered Animals": "Endangered species",
  "Animal Homes": "Burrow",
  "Night Animals": "Nocturnal animal",

  // Science
  "Plants": "Plant",
  "The Human Body": "Human body",
  "The Solar System": "Solar System",
  "Weather & Climate": "Weather",
  "Rocks & Minerals": "Mineral",
  "Light & Sound": "Light",
  "Electricity": "Electricity",
  "States of Matter": "State of matter",
  "Simple Experiments": "Experiment",
  "Ecosystems": "Ecosystem",
  "Recycling": "Recycling",
  "Microorganisms": "Microorganism",

  // Sports
  "Football (Soccer)": "Association football",
  "Basketball": "Basketball",
  "Athletics": "Sport of athletics",
  "African Games": "Africa",
  "Swimming": "Swimming",
  "Fitness & Exercise": "Physical fitness",
  "Famous Athletes": "Athlete",
  "The Olympics": "Olympic Games",
  "Outdoor Adventure": "Outdoor recreation",
  "Martial Arts": "Martial arts",

  // Arts
  "Drawing & Painting": "Painting",
  "Music": "Music",
  "Dance": "Dance",
  "African Masks": "African mask",
  "Sculpture": "Sculpture",
  "Storytelling": "Storytelling",
  "Photography": "Photography",
};

/** Topics with hand-written articles bundled in the app (open with no internet or AI). */
export const CURATED_ARTICLE_TOPICS = ['Yoruba', 'Seven Wonders of the Ancient World'];

const getCuratedArticleOverride = (topic: string): Article | null => {
  const normalized = topic.toLowerCase();

  if (normalized === 'yoruba' || normalized.includes('yoruba people') || normalized.includes('yoruba culture')) {
    return {
      title: 'The Yoruba',
      category: Category.PEOPLE,
      intro:
        'The Yoruba are a large cultural group from West Africa, especially Nigeria, Benin, and Togo. They are connected by related languages, shared history, rich arts, and traditions that have also spread around the world through migration and the African diaspora.',
      funFact:
        'Yoruba is both the name of a people and the name of the language spoken by many Yoruba people.',
      sections: [
        {
          subtitle: 'Where They Live',
          content:
            'Many Yoruba people live in southwestern Nigeria, as well as parts of Benin and Togo. Important Yoruba cities include Ile-Ife, Ibadan, Oyo, and Lagos. Yoruba communities can also be found in many other countries.',
        },
        {
          subtitle: 'Language and History',
          content:
            'Yoruba is a tonal language, which means that changes in pitch can change the meaning of a word. Yoruba history includes important kingdoms and city-states, including Ife and Oyo. Ile-Ife is especially known for its historic art and spiritual importance.',
        },
        {
          subtitle: 'Arts and Traditions',
          content:
            'Yoruba artists are well known for sculpture, beadwork, textiles, music, drumming, dance, and storytelling. Yoruba beliefs and cultural practices have influenced communities in the Caribbean and the Americas as well as West Africa.',
        },
      ],
      relatedTopics: ['West Africa', 'Nigeria', 'African Languages', 'African Art'],
      source: {
        type: 'editorial',
        title: 'ThinkBox curated overview',
      },
    };
  }

  if (
    normalized.includes('seven wonders') ||
    normalized.includes('7 wonders') ||
    normalized.includes('wonders of the world')
  ) {
    return {
      title: 'Seven Wonders of the Ancient World',
      category: Category.WORLD,
      intro:
        'The Seven Wonders of the Ancient World were famous human-made marvels chosen in ancient times. Today, only one still stands, but all seven helped people imagine what was possible with engineering, art, and ambition.',
      funFact:
        'The Great Pyramid of Giza is the only Ancient Wonder that still survives today.',
      sections: [
        {
          subtitle: 'The Original Seven Wonders',
          content:
            '1) Great Pyramid of Giza (Egypt)\n2) Hanging Gardens of Babylon (Iraq, traditional location)\n3) Statue of Zeus at Olympia (Greece)\n4) Temple of Artemis at Ephesus (Turkey)\n5) Mausoleum at Halicarnassus (Turkey)\n6) Colossus of Rhodes (Greece)\n7) Lighthouse of Alexandria, also called the Pharos (Egypt)',
        },
        {
          subtitle: 'Which One Still Exists?',
          content:
            'Only the Great Pyramid of Giza still exists. The others were destroyed over time by earthquakes, fires, or war.',
        },
        {
          subtitle: 'Ancient vs New Wonders',
          content:
            'People also talk about the New 7 Wonders of the World (chosen in 2007): Great Wall of China, Petra, Christ the Redeemer, Machu Picchu, Chichen Itza, Colosseum, and Taj Mahal. These are different from the ancient list.',
        },
      ],
      relatedTopics: [
        'Great Pyramid of Giza',
        'Ancient Egypt',
        'New 7 Wonders of the World',
        'Archaeology',
      ],
    };
  }

  return null;
};

// Fetch Wikipedia API data with redirect/disambiguation resolution
const fetchWikipediaData = async (query: string) => {
  try {
    // Use redirects=1 so Wikipedia auto-resolves redirects to the canonical article
    const response = await wikiFetch(
      `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(query)}&prop=extracts|pageimages&explaintext=true&exintro=true&piprop=original|thumbnail&pithumbsize=1200&redirects=1&format=json&origin=*`
    );
    if (!response.ok) return null; // rate-limited or unavailable
    const data = await response.json().catch(() => null);
    const pages = data?.query?.pages;
    if (!pages) return null;
    const pageId = Object.keys(pages)[0];
    // pageId === '-1' means no article found
    if (pageId === '-1') return null;
    return pages[pageId];
  } catch (error) {
    debugLog('Wikipedia API error:', error);
    return null;
  }
};

const parseTopicQuery = (topic: string) => {
  const topicParts = topic.split(/\s[-–—]\s/);
  const baseTopic = topicParts[0]?.trim() || topic;
  const focusArea = topicParts.length > 1 ? topicParts.slice(1).join(' - ').trim() : null;
  return { baseTopic, focusArea };
};

const uniqueNonEmpty = (items: Array<string | null | undefined>) => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of items) {
    const value = (raw || '').trim();
    if (!value) continue;
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(value);
  }
  return out;
};

const hasUsableWikiExtract = (extract: string) => {
  return Boolean(
    extract &&
    extract.length >= 200 &&
    !extract.toLowerCase().includes('may refer to:') &&
    !extract.toLowerCase().includes('can refer to:') &&
    !extract.toLowerCase().includes('most commonly refers to:')
  );
};

/**
 * Resolve a search query to the canonical Wikipedia article title.
 * Uses opensearch first (fast), then falls back to full-text search.
 */
const fetchWikipediaSearchTitle = async (query: string): Promise<string | null> => {
  try {
    // opensearch gives autocomplete-style results that handle common misspellings
    const osResponse = await wikiFetch(
      `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query)}&limit=3&namespace=0&format=json&origin=*`
    );
    if (osResponse.ok) {
      const osData = await osResponse.json();
      const titles: string[] = osData?.[1] || [];
      if (titles.length > 0) return titles[0];
    }
  } catch {
    // fall through to srsearch
  }

  try {
    const response = await wikiFetch(
      `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=1&format=json&origin=*`
    );
    const data = await response.json();
    return data?.query?.search?.[0]?.title || null;
  } catch (error) {
    console.warn('[Wikipedia Search] error:', error);
    return null;
  }
};

/**
 * For a given Wikipedia article title, resolve through redirects to the
 * canonical article title (e.g. "USA" → "United States").
 */
const resolveWikipediaRedirect = async (title: string): Promise<string> => {
  try {
    const response = await wikiFetch(
      `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&redirects=1&format=json&origin=*`
    );
    const data = await response.json();
    const redirects = data?.query?.redirects;
    if (Array.isArray(redirects) && redirects.length > 0) {
      return redirects[redirects.length - 1].to || title;
    }
    // Check normalized
    const normalized = data?.query?.normalized;
    if (Array.isArray(normalized) && normalized.length > 0) {
      return normalized[normalized.length - 1].to || title;
    }
    return title;
  } catch {
    return title;
  }
};

type WikiPageImageData = { original?: { source?: string }; thumbnail?: { source?: string }; pageimage?: string } | null | undefined;
const extractBestImageFromPage = (wikiData: WikiPageImageData): string | null => {
  if (wikiData?.original?.source) return wikiData.original.source;
  if (wikiData?.thumbnail?.source) return wikiData.thumbnail.source;
  if (wikiData?.pageimage) {
    return `https://en.wikipedia.org/wiki/Special:FilePath/${wikiData.pageimage}`;
  }
  return null;
};

// ── Wikidata image helpers (ranked fallback #1) ─────────────────────────

/**
 * Fetch Wikidata entity by Wikipedia article title and return image filenames
 * from the "image" (P18) and "logo image" (P154) properties.
 */
const fetchWikidataImages = async (articleTitle: string): Promise<string[]> => {
  try {
    // Step 1: resolve Wikipedia title → Wikidata entity ID
    const sitelinksRes = await wikiFetch(
      `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(articleTitle)}&prop=pageprops&ppprop=wikibase_item&redirects=1&format=json&origin=*`
    );
    if (!sitelinksRes.ok) return [];
    const sitelinksData = await sitelinksRes.json();
    const pages = sitelinksData?.query?.pages || {};
    const pageId = Object.keys(pages)[0];
    const entityId = pages?.[pageId]?.pageprops?.wikibase_item;
    if (!entityId) return [];

    // Step 2: fetch entity claims for P18 (image) + P154 (logo)
    const claimsRes = await wikiFetch(
      `https://www.wikidata.org/w/api.php?action=wbgetclaims&entity=${entityId}&property=P18&format=json&origin=*`
    );
    if (!claimsRes.ok) return [];
    const claimsData = await claimsRes.json();
    const imageClaims = claimsData?.claims?.P18 || [];

    const urls: string[] = [];
    for (const claim of imageClaims) {
      const filename = claim?.mainsnak?.datavalue?.value;
      if (filename) {
        urls.push(
          `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=1200`
        );
      }
    }
    return urls;
  } catch {
    return [];
  }
};

/**
 * Fetch images from Wikimedia Commons categories related to the article.
 * This gives us a broader pool of images than the single lead page image.
 */
const fetchWikimediaCommonsImages = async (
  articleTitle: string,
  limit: number
): Promise<string[]> => {
  try {
    const response = await wikiFetch(
      `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(articleTitle)}&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url&iiurlwidth=1200&format=json&origin=*`
    );
    if (!response.ok) return [];
    const data = await response.json();
    const pages = data?.query?.pages || {};
    const urls: string[] = [];
    for (const page of Object.values(pages) as Array<{ imageinfo?: Array<{ thumburl?: string; url?: string }> }>) {
      const url = page?.imageinfo?.[0]?.thumburl || page?.imageinfo?.[0]?.url;
      if (url && !url.includes('.svg')) {
        urls.push(url);
      }
    }
    return urls;
  } catch {
    return [];
  }
};

/**
 * Resolve multiple image candidates through a ranked fallback chain:
 *   1. Wikipedia page image(s) — direct title + mapped title + search-resolved title
 *   2. Wikidata P18 images for the canonical article
 *   3. Wikimedia Commons category search
 *   4. Offline/cached topic thumbnail
 *
 * For space/astronomy topics, NASA images are tried first as before.
 */
const resolveImageCandidates = async (
  seed: string,
  limit: number
): Promise<string[]> => {
  // ── NASA path for space topics ──
  if (isSpaceAstronomyTopic(seed)) {
    const normalizedSeed = normalizeSpaceQuery(seed);
    const nasaQueries = uniqueNonEmpty([
      normalizedSeed,
      `${normalizedSeed} NASA`,
      `${normalizedSeed} astronomy`,
      seed,
    ]);

    const nasaImages: string[] = [];
    const seenNasa = new Set<string>();

    for (const query of nasaQueries) {
      const images = await fetchNasaImageCandidates(query, limit);
      for (const image of images) {
        if (seenNasa.has(image)) continue;
        seenNasa.add(image);
        nasaImages.push(image);
        if (nasaImages.length >= limit) return nasaImages;
      }
    }

    if (nasaImages.length > 0) return nasaImages;
    // fall through to Wikipedia/Wikidata if NASA has nothing
  }

  const { baseTopic, focusArea } = parseTopicQuery(seed);
  const mappedBase = TOPIC_TO_WIKIPEDIA_MAP[baseTopic] || baseTopic;

  // Build ordered list of candidate titles to try
  const directCandidates = uniqueNonEmpty([
    mappedBase,
    baseTopic,
    focusArea ? `${mappedBase} ${focusArea}` : null,
    focusArea ? `${baseTopic} ${focusArea}` : null,
    focusArea,
    seed,
  ]);

  const images: string[] = [];
  const seen = new Set<string>();

  const addIfUnique = (value: string | null) => {
    if (!value) return false;
    if (seen.has(value)) return false;
    seen.add(value);
    images.push(value);
    return true;
  };

  // ── Layer 1: Wikipedia page images (direct titles) ──
  let resolvedCanonicalTitle: string | null = null;
  for (const candidate of directCandidates) {
    const wikiData = await fetchWikipediaData(candidate);
    if (wikiData) {
      if (!resolvedCanonicalTitle && wikiData.title) {
        resolvedCanonicalTitle = wikiData.title;
      }
      addIfUnique(extractBestImageFromPage(wikiData));
      if (images.length >= limit) return images;
    }
  }

  // ── Layer 1b: search-resolved titles ──
  for (const candidate of directCandidates) {
    const searchTitle = await fetchWikipediaSearchTitle(candidate);
    if (!searchTitle) continue;
    if (!resolvedCanonicalTitle) resolvedCanonicalTitle = searchTitle;
    const wikiData = await fetchWikipediaData(searchTitle);
    if (wikiData) {
      addIfUnique(extractBestImageFromPage(wikiData));
      if (images.length >= limit) return images;
    }
  }

  // ── Layer 2: Wikidata P18 images ──
  const wikidataTitle = resolvedCanonicalTitle || mappedBase;
  try {
    const wdImages = await fetchWikidataImages(wikidataTitle);
    for (const url of wdImages) {
      addIfUnique(url);
      if (images.length >= limit) return images;
    }
  } catch {
    // non-critical
  }

  // ── Layer 3: Wikimedia Commons search ──
  try {
    const remaining = limit - images.length;
    if (remaining > 0) {
      const commonsImages = await fetchWikimediaCommonsImages(
        wikidataTitle,
        remaining + 2 // fetch a few extra in case of dupes
      );
      for (const url of commonsImages) {
        addIfUnique(url);
        if (images.length >= limit) return images;
      }
    }
  } catch {
    // non-critical
  }

  // ── Layer 4: offline topic thumbnail ──
  if (images.length === 0) {
    try {
      const offlineTopic = await getOfflineTopic(seed);
      if (offlineTopic?.thumbnail) {
        addIfUnique(offlineTopic.thumbnail);
      }
    } catch {
      // non-critical
    }
  }

  return images;
};

const fetchBestWikipediaExtract = async (preferredQuery: string, fallbackQuery: string) => {
  const tried = new Set<string>();

  const tryQuery = async (query: string) => {
    const normalized = query.trim();
    if (!normalized || tried.has(normalized.toLowerCase())) return null;
    tried.add(normalized.toLowerCase());

    const page = await fetchWikipediaData(normalized);
    const extract = page?.extract || '';

    // Detect disambiguation pages — try the first linked article
    if (
      extract &&
      (extract.toLowerCase().includes('may refer to:') ||
        extract.toLowerCase().includes('can refer to:') ||
        extract.toLowerCase().includes('most commonly refers to:'))
    ) {
      debugLog(`[Wikipedia] Disambiguation detected for "${normalized}", resolving…`);
      // Try "<title> (topic)" pattern which is the typical disambiguation target
      const disambigTitle = await fetchWikipediaSearchTitle(normalized);
      if (disambigTitle && disambigTitle.toLowerCase() !== normalized.toLowerCase()) {
        return tryQuery(disambigTitle);
      }
      return null;
    }

    if (hasUsableWikiExtract(extract)) {
      // Resolve through redirects to get the canonical title
      const canonicalTitle = await resolveWikipediaRedirect(normalized);
      return { extract, resolvedTitle: canonicalTitle || normalized };
    }
    return null;
  };

  const directHit = await tryQuery(preferredQuery);
  if (directHit) return directHit;

  const fallbackHit = await tryQuery(fallbackQuery);
  if (fallbackHit) return fallbackHit;

  // Try opensearch + srsearch resolution for both queries
  const preferredSearchTitle = await fetchWikipediaSearchTitle(preferredQuery);
  if (preferredSearchTitle) {
    const preferredSearchHit = await tryQuery(preferredSearchTitle);
    if (preferredSearchHit) return preferredSearchHit;
  }

  const fallbackSearchTitle = await fetchWikipediaSearchTitle(fallbackQuery);
  if (fallbackSearchTitle) {
    const fallbackSearchHit = await tryQuery(fallbackSearchTitle);
    if (fallbackSearchHit) return fallbackSearchHit;
  }

  return null;
};

/**
 * Offline, on-brand placeholder (inline SVG data URI) used when no photo is found.
 * Never cached, so a later visit can still find a real photo.
 */
const PLACEHOLDER_TONES = ['#9ac83c', '#2b5c8a', '#a9431d', '#6a4789', '#2c6e62', '#7a5c22', '#a3363a', '#335c76', '#74502e'];
export const makePlaceholderImage = (seed: string, width = 800, height = 600): string => {
  const label = seed.replace(/\s+-\s+.*$/, '').trim() || 'ThinkBox';
  let hash = 0;
  for (let i = 0; i < label.length; i++) hash = (hash * 31 + label.charCodeAt(i)) >>> 0;
  const tone = PLACEHOLDER_TONES[hash % PLACEHOLDER_TONES.length];
  const initial = label.charAt(0).toUpperCase();
  const shortLabel = label.length > 28 ? label.slice(0, 26) + '…' : label;
  const fontSize = Math.round(Math.min(width, height) * 0.38);
  const labelSize = Math.max(14, Math.round(Math.min(width, height) * 0.07));
  const escapeXml = (v: string) => v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c] as string);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `<rect width="100%" height="100%" fill="${tone}"/>` +
    `<circle cx="${width * 0.82}" cy="${height * 0.2}" r="${Math.min(width, height) * 0.32}" fill="#ffffff" fill-opacity="0.08"/>` +
    `<text x="50%" y="48%" text-anchor="middle" dominant-baseline="middle" font-family="Fredoka, Nunito, Arial, sans-serif" font-weight="700" font-size="${fontSize}" fill="#ffffff" fill-opacity="0.9">${escapeXml(initial)}</text>` +
    `<text x="50%" y="${height * 0.82}" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="700" font-size="${labelSize}" fill="#ffffff" fill-opacity="0.85">${escapeXml(shortLabel)}</text>` +
    `</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const isPlaceholderImage = (src: string) => src.startsWith('data:image/svg+xml');

/**
 * Wikimedia often returns the ORIGINAL file (several MB, 4000px+). Ask for a resized
 * copy at a standard width instead (Special:FilePath?width= handles small originals).
 */
const WIKIMEDIA_WIDTHS = [250, 330, 500, 960, 1280];
export const sizedImageUrl = (url: string, width: number): string => {
  const match = url.match(/^https:\/\/upload\.wikimedia\.org\/wikipedia\/(commons|en)\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/?#]+)/i);
  if (!match) return url;
  const [, project, fileName] = match;
  if (/\.svg$/i.test(fileName)) return url;
  const bucket = WIKIMEDIA_WIDTHS.find((w) => w >= width) || WIKIMEDIA_WIDTHS[WIKIMEDIA_WIDTHS.length - 1];
  const host = project === 'en' ? 'en.wikipedia.org' : 'commons.wikimedia.org';
  return `https://${host}/wiki/Special:FilePath/${fileName}?width=${bucket}`;
};

// Get image from Wikipedia
export const getImageUrl = async (seed: string, width = 800, height = 600): Promise<string> => {
  const cacheKey = `image_${seed}_${width}x${height}`;
  if (imageCache.has(cacheKey)) {
    return imageCache.get(cacheKey)!;
  }

  try {
    const images = await resolveImageCandidates(seed, 1);
    if (images.length > 0) {
      const best = sizedImageUrl(images[0], width);
      imageCache.set(cacheKey, best);
      return best;
    }

  } catch (error) {
    console.warn(`[Image] lookup failed for ${seed}:`, error);
  }

  // Offline placeholder (not cached, so a later lookup can still succeed)
  return makePlaceholderImage(seed, width, height);
};

export const getImageUrls = async (
  seed: string,
  width = 800,
  height = 600,
  limit = 4
): Promise<string[]> => {
  const safeLimit = Math.max(1, Math.min(limit, 8));
  const cacheKey = `image_list_${seed}_${width}x${height}_${safeLimit}`;

  if (imageListCache.has(cacheKey)) {
    return imageListCache.get(cacheKey)!;
  }

  try {
    const found = await resolveImageCandidates(seed, safeLimit);
    if (found.length > 0) {
      const images = [...new Set(found.map((url) => sizedImageUrl(url, width)))];
      imageListCache.set(cacheKey, images);
      const singleKey = `image_${seed}_${width}x${height}`;
      imageCache.set(singleKey, images[0]);
      return images;
    }
  } catch (error) {
    console.warn(`[Image List Error] Failed to fetch images for ${seed}:`, error);
  }

  return [makePlaceholderImage(seed, width, height)];
};

// Fetch properly aligned images from Wikipedia
export const fetchWikimediaImage = async (
  topic: string,
  width: number = 800,
  height: number = 600
): Promise<string> => {
  return getImageUrl(topic, width, height);
};

export const fetchWikimediaImages = async (
  topic: string,
  width: number = 800,
  height: number = 600,
  limit: number = 4
): Promise<string[]> => {
  return getImageUrls(topic, width, height, limit);
};

// Get Wikipedia content and enrich with Gemini for ThinkBox structure
/**
 * Builds a plain ThinkBox article from a source extract when AI structuring is
 * unavailable: intro, a "did you know" fact, and the text split into short sections.
 */
const buildSourceSummaryArticle = (topic: string, sourceContent: string, sourceName: string, imageSeed: string): Article => {
  const sentences = sourceContent
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“])/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);
  const intro = sentences.slice(0, 2).join(' ') || `Learn about ${topic}.`;
  const rest = sentences.slice(2);
  const fact = rest.find((s) => /\d/.test(s)) || rest[0] || sentences[0] || '';
  const titles = ['Overview', 'Key Facts', 'More to Explore', 'Did You Know More?'];
  const sections: Article['sections'] = [];
  for (let i = 0; i < rest.length && sections.length < 4; i += 3) {
    sections.push({ subtitle: titles[sections.length], content: rest.slice(i, i + 3).join(' ') });
  }
  if (sections.length === 0) sections.push({ subtitle: 'Overview', content: intro });
  const isNasa = sourceName === 'NASA';
  return {
    title: topic,
    category: 'Encyclopedia',
    intro,
    funFact: fact,
    sections,
    relatedTopics: [],
    imageSeed,
    source: {
      type: isNasa ? 'nasa' : 'wikipedia',
      title: imageSeed,
      url: isNasa ? 'https://www.nasa.gov/' : `https://en.wikipedia.org/wiki/${encodeURIComponent(imageSeed.replace(/ /g, '_'))}`,
    },
    reviewStatus: 'source-summary',
  };
};

/**
 * Child-friendly error shown in the app. The technical cause stays in the console.
 */
export class ArticleLoadError extends Error {
  topic: string;
  constructor(topic: string, message: string) {
    super(message);
    this.name = 'ArticleLoadError';
    this.topic = topic;
  }
}

const toFriendlyArticleError = (topic: string, error: unknown): ArticleLoadError => {
  const cause = error instanceof Error ? error.message : String(error);
  const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
  console.warn('[Article] load failed:', cause);
  if (offline) {
    return new ArticleLoadError(topic, `You're offline, so we can't open "${topic}" right now. School lessons still work without internet.`);
  }
  if (/Could not find detailed information|NASA did not return/.test(cause)) {
    return new ArticleLoadError(topic, `We couldn't find enough about "${topic}" yet. Try a different word, or pick a topic from the subjects.`);
  }
  if (/rate-limited|429/.test(cause)) {
    return new ArticleLoadError(topic, 'Lots of explorers are reading right now. Please wait a minute and try again.');
  }
  return new ArticleLoadError(topic, `We couldn't open "${topic}" right now. Please try again in a moment, or explore another topic.`);
};

export const fetchArticle = async (topic: string): Promise<Article> => {
  const cacheKey = `article_${topic}`;
  const cached = contentCache.get(cacheKey);
  if (cached) return cached;

  try {
    await loadLessonLibrary();
    const curriculumNote = getDynamicCurriculumNote(topic);
    if (curriculumNote) {
      contentCache.set(cacheKey, curriculumNote);
      return curriculumNote;
    }

    // Approved repository content is authoritative; AI remains the resilient fallback.
    if ((await getCapabilities()).articleRepository) try {
      const repositoryTopicId = getCanonicalTopicId(parseTopicQuery(topic).baseTopic);
      const repositoryResponse = await fetch(
        `/api/system/articles/${encodeURIComponent(repositoryTopicId)}`,
        { cache: 'no-store' }
      );
      if (repositoryResponse.ok) {
        const repositoryArticle = (await repositoryResponse.json()) as Article;
        const enrichedRepositoryArticle = enrichArticleMetadata(repositoryArticle, topic);
        contentCache.set(cacheKey, enrichedRepositoryArticle);
        return enrichedRepositoryArticle;
      }
    } catch (repositoryError) {
      console.warn('[Article] Published repository unavailable, using dynamic fallback:', repositoryError);
    }

    const curatedArticle = getCuratedArticleOverride(topic);
    if (curatedArticle) {
      const enrichedArticle = enrichArticleMetadata(curatedArticle, topic);
      contentCache.set(cacheKey, enrichedArticle);
      return enrichedArticle;
    }

    // If offline, try local cache first.
    if (typeof navigator !== 'undefined' && navigator && navigator.onLine === false) {
      const offlineHit = await getOfflineTopic(topic);
      if (offlineHit) {
        const article = enrichArticleMetadata(toArticleFromOffline(offlineHit), topic);
        contentCache.set(cacheKey, article);
        return article;
      }
    }

    const { baseTopic, focusArea } = parseTopicQuery(topic);
    const isSpaceTopic = isSpaceAstronomyTopic(topic) || isSpaceAstronomyTopic(baseTopic);

    let sourceContent = '';
    let sourceName = 'Wikipedia';
    let sourceImageSeed = getImageSeed(topic);
    let text = '';
    let generationError: unknown = null;

    // Already generated before? Serve the saved copy instantly (no Wikipedia, no AI).
    try {
      const savedResponse = await fetch(`/api/system/generate?topic=${encodeURIComponent(topic)}`);
      if (savedResponse.status === 200) {
        const saved = (await savedResponse.json()) as { text?: string; sourceName?: string; imageSeed?: string };
        if (typeof saved.text === 'string') {
          text = saved.text;
          sourceName = saved.sourceName === 'NASA' ? 'NASA' : 'Wikipedia';
          sourceImageSeed = saved.imageSeed || sourceImageSeed;
        }
      }
    } catch {
      /* no saved copy available: continue with the normal pipeline */
    }

    if (!text && isSpaceTopic) {
      const normalizedTopic = normalizeSpaceQuery(topic);
      const normalizedBaseTopic = normalizeSpaceQuery(baseTopic);
      debugLog(`[Article Fetch] Trying NASA source for: ${normalizedTopic}`);
      const nasaHit = await fetchBestNasaExtract(normalizedTopic, normalizedBaseTopic);
      if (nasaHit) {
        sourceContent = nasaHit.extract;
        sourceName = 'NASA';
        sourceImageSeed = nasaHit.resolvedTitle;
        debugLog(`[Article Fetch] NASA resolved title: ${nasaHit.resolvedTitle}`);
      } else {
        throw new Error(`NASA did not return enough information for "${normalizedBaseTopic}" right now. Please try another space topic or try again shortly.`);
      }
    }

    if (!text && !sourceContent && !isSpaceTopic) {
      // Map friendly title to Wikipedia article name (resolve with base topic for option-queries)
      const wikipediaQuery = TOPIC_TO_WIKIPEDIA_MAP[baseTopic] || baseTopic;
      debugLog(`[Article Fetch] Searching Wikipedia for: ${topic} (base: ${baseTopic}, mapped to: ${wikipediaQuery})`);

      // Get Wikipedia content with fallback resolution
      const wikiHit = await fetchBestWikipediaExtract(wikipediaQuery, baseTopic);
      if (!wikiHit) {
        throw new Error(`Could not find detailed information about "${baseTopic}". Try a more specific search term.`);
      }

      debugLog(`[Article Fetch] Wikipedia resolved title: ${wikiHit.resolvedTitle}`);
      sourceContent = wikiHit.extract;
      sourceName = 'Wikipedia';
      sourceImageSeed = wikiHit.resolvedTitle;
    }

    // Structure the public source text into a ThinkBox article on the server.
    // AI provider keys live only on the server (see app/api/system/generate).
    // Wait at most 12 s in the browser; the server keeps going and saves the article,
    // so the next visit gets the full AI version instantly.
    if (!text && !isAiCoolingDown()) try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12_000);
      const response = await fetch('/api/system/generate', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, sourceName, sourceContent, focusArea, imageSeed: sourceImageSeed }),
      });
      clearTimeout(timer);
      const data = (await response.json().catch(() => ({}))) as { text?: string; code?: string };
      if (response.ok && typeof data.text === 'string') {
        text = data.text;
      } else {
        generationError = new Error(data.code || 'generation-failed');
        if (data.code !== 'invalid') startAiCooldown();
      }
    } catch (error) {
      generationError = error;
      startAiCooldown();
    }

    // ── Tier 5: Local in-browser AI (works fully offline) ────────────────────
    if (!text && isLocalAIReady()) {
      try {
        debugLog('[Article] Trying local AI for:', topic);
        const localArticle = await generateLocalArticle(topic, sourceContent);
        const enriched = enrichArticleMetadata(localArticle, topic);
        contentCache.set(cacheKey, enriched);
        return enriched;
      } catch (localError) {
        console.error('[Article] Local AI fallback failed:', localError);
        // Fall through to throw
      }
    }

    // No AI answer in time: build a readable article straight from the source text
    // (Wikipedia/NASA), so every topic still opens. Not saved, so AI can improve it later.
    if (!text && sourceContent.trim()) {
      debugLog('[Article] Using source summary for:', topic, generationError);
      const summary = enrichArticleMetadata(buildSourceSummaryArticle(topic, sourceContent, sourceName, sourceImageSeed), topic);
      contentCache.set(cacheKey, summary);
      return summary;
    }

    if (!text) {
      throw generationError || new Error('generation-unavailable');
    }

    let article: Article;
    try {
      article = JSON.parse(text) as Article;
    } catch (parseError) {
      console.error('[Article] JSON parse error:', parseError);
      console.error('[Article] Failed to parse text:', text);
      throw new Error('invalid-generated-json');
    }

    // Validate article structure and add defaults if missing
    if (!article.sections || !Array.isArray(article.sections)) {
      console.warn('[Article] Missing or invalid sections, adding defaults');
      article.sections = [];
    }
    if (!article.relatedTopics || !Array.isArray(article.relatedTopics)) {
      console.warn('[Article] Missing or invalid relatedTopics, adding defaults');
      article.relatedTopics = [];
    }
    if (!article.title) article.title = topic;
    if (!article.intro) article.intro = `Learn about ${topic}.`;
    if (!article.funFact) article.funFact = `${topic} is fascinating!`;
    if (!article.imageSeed) article.imageSeed = sourceImageSeed;
    article.source = article.source || {
      type: sourceName === 'NASA' ? 'nasa' : 'wikipedia',
      title: sourceName === 'NASA' ? sourceImageSeed : sourceImageSeed,
      url: sourceName === 'NASA'
        ? 'https://www.nasa.gov/'
        : `https://en.wikipedia.org/wiki/${encodeURIComponent(sourceImageSeed.replace(/ /g, '_'))}`,
    };
    article = enrichArticleMetadata(article, topic);

    debugLog('[Article] Successfully structured:', {
      title: article.title,
      sectionsCount: article.sections.length,
      relatedTopicsCount: article.relatedTopics.length
    });

    contentCache.set(cacheKey, article);
    return article;

  } catch (error) {
    console.error("Article fetch error:", error);

    // Try offline fallback before surfacing error
    try {
      const offlineHit = await getOfflineTopic(topic);
      if (offlineHit) {
        const article = enrichArticleMetadata(toArticleFromOffline(offlineHit), topic);
        contentCache.set(cacheKey, article);
        return article;
      }
    } catch (offlineErr) {
      console.warn('[Article] offline fallback failed:', offlineErr);
    }

    // Re-throw the error with a helpful message for the user
    throw toFriendlyArticleError(topic, error);
  }
};

export const fetchSuggestions = async (category: Category): Promise<TopicPreview[]> => {
  // Curated static topics only; AI suggestions were removed from the browser bundle.
  return STATIC_TOPICS[category] || [];
};
