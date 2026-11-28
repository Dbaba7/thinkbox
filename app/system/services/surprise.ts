import { ACADEMIC_CURRICULUM } from '../curriculum';
import { SUBCATEGORIES_DATA } from '../constants';
import { CURATED_ARTICLE_TOPICS } from './geminiService';
import { getDynamicCurriculumNote } from './curriculumNotes';

/**
 * "Surprise me" picks. When article generation is not configured, only topics that are
 * guaranteed to open are used: hand-written articles, lessons with real (not template)
 * notes, and articles published in the repository.
 */

const unique = (items: string[]) => [...new Set(items.filter(Boolean))];

const TEMPLATE_SUFFIX = '— Academic Lesson Notes';

// Not cached: the lesson library loads in the background, so the list can grow.
export const getCuratedLessonQueries = (): string[] => {
  return ACADEMIC_CURRICULUM.flatMap((grade) =>
    grade.subjects.flatMap((subject) => subject.lessons.map((lesson) => lesson.query))
  ).filter((query) => {
    const note = getDynamicCurriculumNote(query);
    return Boolean(note && !note.title.endsWith(TEMPLATE_SUFFIX));
  });
};

export const getOfflineSurprisePool = (publishedTitles: string[] = []) =>
  unique([...CURATED_ARTICLE_TOPICS, ...getCuratedLessonQueries(), ...publishedTitles]);

export const getFullSurprisePool = (publishedTitles: string[] = []) =>
  unique([
    ...Object.values(SUBCATEGORIES_DATA).flatMap((subcategories) => subcategories.flatMap((s) => s.topics)),
    ...publishedTitles,
  ]);

/** Returns up to `count` shuffled picks, skipping recently shown ones when possible. */
export const pickSurprises = (pool: string[], recent: string[], count = 3): string[] => {
  const fresh = pool.filter((topic) => !recent.includes(topic));
  const source = fresh.length >= count ? fresh : pool;
  const shuffled = [...source];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
};
