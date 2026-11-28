import fs from 'node:fs';
import path from 'node:path';

/**
 * Saved AI-structured encyclopedia articles (content/articles/<slug>.json).
 * Generating an article can take a long time on a slow connection, so each one is
 * generated once and then served instantly. Commit content/articles to ship them
 * with the app (they then also work offline and without an API key).
 */

export interface SavedArticle {
  topic: string;
  sourceName: 'Wikipedia' | 'NASA';
  imageSeed: string;
  text: string; // the model's article JSON
  savedAt: string;
}

const ARTICLE_DIR = path.join(process.cwd(), 'content', 'articles');

export const articleSlug = (topic: string) =>
  topic.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 120);

/** Topics that have a saved article (served instantly). */
export function listSavedArticleTopics(): string[] {
  try {
    return fs
      .readdirSync(ARTICLE_DIR)
      .filter((file) => file.endsWith('.json'))
      .map((file) => (JSON.parse(fs.readFileSync(path.join(ARTICLE_DIR, file), 'utf8')) as SavedArticle).topic)
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function readSavedArticle(topic: string): SavedArticle | null {
  const slug = articleSlug(topic);
  if (!slug) return null;
  try {
    return JSON.parse(fs.readFileSync(path.join(ARTICLE_DIR, `${slug}.json`), 'utf8')) as SavedArticle;
  } catch {
    return null;
  }
}

/** Saves locally (development) or when ARTICLE_CACHE_WRITE=1. Never throws. */
export function saveArticle(entry: Omit<SavedArticle, 'savedAt'>) {
  const allowed = process.env.NODE_ENV !== 'production' || process.env.ARTICLE_CACHE_WRITE === '1';
  const slug = articleSlug(entry.topic);
  if (!allowed || !slug) return;
  try {
    JSON.parse(entry.text); // only keep valid article JSON
    fs.mkdirSync(ARTICLE_DIR, { recursive: true });
    fs.writeFileSync(path.join(ARTICLE_DIR, `${slug}.json`), JSON.stringify({ ...entry, savedAt: new Date().toISOString() }, null, 2) + '\n');
  } catch {
    /* read-only file system or bad JSON: serving still works, it just isn't saved */
  }
}
