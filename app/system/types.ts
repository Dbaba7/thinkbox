export interface ArticleSection {
  subtitle: string;
  content: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface TopicMastery {
  attempts: number;
  correct: number;
  accuracy: number;
  level: number;
  lastAttemptAt: number;
  nextReviewAt: number;
}

export interface Article {
  topicId?: string;
  title: string;
  intro: string;
  funFact: string;
  sections: ArticleSection[];
  relatedTopics: string[];
  category: string;
  imageSeed?: string;
  ageRange?: [number, number];
  source?: {
    type: 'wikipedia' | 'nasa' | 'editorial' | 'offline';
    title?: string;
    url?: string;
    accessedAt?: string;
  };
  reviewStatus?: 'ai-draft' | 'review' | 'published' | 'needs-update' | 'source-summary';
  quiz?: QuizQuestion[];
  isCurriculumNote?: boolean;
  gradeLabel?: string;
}

export interface TopicPreview {
  title: string;
  category: string;
  description: string;
}

export interface CurriculumLesson {
  title: string;
  description: string;
  query: string;
}

export interface CurriculumSubject {
  name: string;
  lessons: CurriculumLesson[];
}

export interface GradeCurriculum {
  grade: number;
  label: string;
  stage: string;
  subjects: CurriculumSubject[];
}

export interface Subcategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  category: string;
  topics: TopicPreview[];
}

export interface SavedArticle {
  title: string;
  category: string;
  dateAdded: number;
}

export enum ViewState {
  HOME = 'HOME',
  SUBCATEGORIES = 'SUBCATEGORIES',
  ARTICLE = 'ARTICLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR',
  BACKPACK = 'BACKPACK',
  PROFILE = 'PROFILE',
  IMPACTLAB = 'IMPACTLAB',
}

export interface ReadHistoryItem {
  title: string;
  category: string;
  readAt: number; // timestamp
}

export type AvatarId = 'dbaba' | 'mimi' | 'dogo' | 'steph' | 'badosh';

export interface AvatarMeta {
  id: AvatarId;
  name: string;
  image: string; // path to image
  unlockAchievement?: string; // achievement id
}

export interface CategoryConfig {
  icon: string;
  description: string;
  cssClass: string;
}

export interface UserSettings {
  textSize: 'normal' | 'large' | 'xl';
  dyslexicFont: boolean;
  avatar?: AvatarId;
  theme?: string;
}

export const DEFAULT_SETTINGS: UserSettings = {
  textSize: 'normal',
  dyslexicFont: false,
  avatar: 'dbaba',
};

export type Avatar = {
  id: string;
  name: string;
  image: string;
  unlockAchievement?: string;
};

export const avatars: Avatar[] = [
  { id: 'dbaba', name: 'D-Baba', image: '/ThinkBox/ThinkBox Characters/D-Baba.jpg' },
  { id: 'mimi', name: 'Mimi', image: '/ThinkBox/ThinkBox Characters/Mimi.jpg', unlockAchievement: 'streak_20' },
  { id: 'dogo', name: 'Dogo', image: '/ThinkBox/ThinkBox Characters/Dogo.jpg', unlockAchievement: 'streak_20' },
  { id: 'steph', name: 'Steph', image: '/ThinkBox/ThinkBox Characters/Steph.jpg', unlockAchievement: 'streak_20' },
  { id: 'badosh', name: 'Badosh', image: '/ThinkBox/ThinkBox Characters/Badosh.jpg', unlockAchievement: 'streak_20' },
];

export function getGuideCharacter(level: number): Avatar {
  const characterIndex = Math.min(avatars.length - 1, Math.max(0, Math.floor((level - 1) / 2)));
  return avatars[characterIndex];
}
export type Achievement = {
  id: string;
  icon: string;
  title: string;
  description: string;
  unlockedAt?: number;
  unlocksAvatar?: AvatarId;
  unlocksTheme?: string;
};

export const achievements: Achievement[] = [
  { id: 'first_read',      icon: '🌱', title: 'First Steps',       description: 'Read your very first article' },
  { id: 'read_10',         icon: '📚', title: 'Bookworm',          description: 'Read 10 articles' },
  { id: 'read_25',         icon: '🧠', title: 'Knowledge Seeker',  description: 'Read 25 articles' },
  { id: 'read_50',         icon: '🎓', title: 'Scholar',           description: 'Read 50 articles' },
  { id: 'streak_3',        icon: '🔥', title: 'On Fire',           description: 'Keep a 3-day streak' },
  { id: 'streak_7',        icon: '💪', title: 'Dedicated',         description: 'Keep a 7-day streak' },
  { id: 'streak_20',       icon: '🎯', title: 'Character Unlocked',description: 'Keep a 20-day streak' },
  { id: 'streak_30',       icon: '👑', title: 'Legend',            description: 'Keep a 30-day streak' },
  { id: 'all_categories',  icon: '🗺️', title: 'Explorer',          description: 'Read in all 9 categories' },
  { id: 'backpack_5',      icon: '🎒', title: 'Collector',         description: 'Save 5 articles to your Backpack' },
  { id: 'backpack_20',     icon: '📦', title: 'Archivist',         description: 'Save 20 articles to your Backpack' },
  { id: 'quiz_1',          icon: '✏️', title: 'Quiz Taker',        description: 'Complete your first quiz' },
  { id: 'quiz_5',          icon: '🏆', title: 'Quiz Champion',     description: 'Complete 5 quizzes' },
  { id: 'quiz_perfect',    icon: '⭐', title: 'Perfect Score',     description: 'Get 100% on a quiz' },
  { id: 'quiz_perfect_3',  icon: '🌟', title: 'Quiz Master',       description: 'Get 3 perfect quiz scores' },
  { id: 'level_5',         icon: '🚀', title: 'Level Up',          description: 'Reach Level 5' },
  { id: 'level_10',        icon: '💎', title: 'Elite',             description: 'Reach Level 10' },
  { id: 'daily_challenge', icon: '☀️', title: 'Daily Hero',        description: 'Complete the Topic of the Day' },
  { id: 'impact_first',    icon: '🔎', title: 'Problem Spotter',   description: 'Start your first ImpactLab project' },
  { id: 'impact_complete', icon: '🌍', title: 'Change Maker',      description: 'Complete an ImpactLab project' },
  { id: 'impact_3',        icon: '🦸', title: 'Impact Champion',   description: 'Complete 3 ImpactLab projects' },
  { id: 'impact_verified', icon: '✅', title: 'Verified Impact',   description: 'Have a teacher verify your results' },
];

export const ALL_ACHIEVEMENTS = achievements;

export enum Category {
  ANIMALS = 'Animals & Nature',
  SCIENCE = 'Science & Space',
  HISTORY = 'History & Civilizations',
  PEOPLE = 'People & Leaders',
  WORLD = 'World & Places',
  ARTS = 'Arts & Music',
  SPORTS = 'Sports & Games',
  TECH = 'Technology',
  READING = 'Reading & Stories'
}