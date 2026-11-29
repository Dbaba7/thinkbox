'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { ViewState, Article, Category, UserSettings, DEFAULT_SETTINGS, SavedArticle, ReadHistoryItem, Achievement, ALL_ACHIEVEMENTS, TopicMastery } from './types';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { SubcategoryView } from './components/SubcategoryView';
import { ArticleView } from './components/ArticleView';
import { BackpackView } from './components/BackpackView';
import { ProfileView } from './components/ProfileView';
import { LevelUpToast } from './components/LevelUpToast';
import { Loader } from './components/Loader';
import { SystemErrorBoundary } from './components/SystemErrorBoundary';
import { AIModelStatus } from './components/AIModelStatus';
import { AssistantPanel } from './components/AssistantPanel';
import { DictionaryPanel } from './components/DictionaryPanel';
import { FeedbackForm } from './components/FeedbackForm';
import { fetchArticle } from './services/geminiService';
import { loadLessonLibrary } from './services/curriculumNotes';
import { SUBCATEGORIES_DATA } from './constants';
import { getOfflineSurprisePool, pickSurprises } from './services/surprise';
import { AlertCircle } from 'lucide-react';
import { QuizResult, updateTopicMastery } from './services/learning';
import { readCachedStats } from './impact/store';
import { LearnerPicker } from './components/LearnerPicker';
import { Onboarding, ONBOARDED_KEY } from './components/Onboarding';
import { PICKED_THIS_SESSION, getProfiles, isSignedIn, recordActiveDay } from './profiles';
import type { ImpactStats } from './impact/types';
import dynamic from 'next/dynamic';
import './globals.css';

// ImpactLab loads only when opened, so the home page stays light on slow phones.
const ImpactLabView = dynamic(() => import('./components/impact/ImpactLabView').then((m) => m.ImpactLabView), {
  ssr: false,
  loading: () => <Loader message="Opening ImpactLab…" />,
});

export default function SystemPage() {
  const [viewState, setViewState] = useState<ViewState>(ViewState.HOME);
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchFilter, setSearchFilter] = useState('');
  const [exploredCategories, setExploredCategories] = useState<Set<string>>(
    new Set()
  );
  const [homeCategory, setHomeCategory] = useState<Category>(Category.ANIMALS);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string | null>(null);

  // -- Loading State --
  const [isLoading, setIsLoading] = useState(true);
  
  // -- Backpack state --
  const [savedArticles, setSavedArticles] = useState<SavedArticle[]>([]);

  // -- XP State --
  const [userXP, setUserXP] = useState(0);
  const [userLevel, setUserLevel] = useState(1);

  // -- Streak State --
  const [streakCount, setStreakCount] = useState(1);

  // -- Reading History --
  const [readHistory, setReadHistory] = useState<ReadHistoryItem[]>([]);

  // -- Quiz Stats --
  const [quizzesCompleted, setQuizzesCompleted] = useState(0);
  const [perfectQuizzes, setPerfectQuizzes] = useState(0);
  const [topicMastery, setTopicMastery] = useState<Record<string, TopicMastery>>({});

  // -- Achievements --
  const [achievements, setAchievements] = useState<Achievement[]>(
    ALL_ACHIEVEMENTS.map((a) => ({ ...a }))
  );

  // -- Level-up toast --
  const [levelUpToast, setLevelUpToast] = useState<number | null>(null);

  // Feedback modal state
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [lastTopic, setLastTopic] = useState<string | null>(null);
  const [loaderMessage, setLoaderMessage] = useState('Opening your topic…');
  const [savedTopics, setSavedTopics] = useState<string[]>([]);
  const [publishedTitles, setPublishedTitles] = useState<string[]>([]);
  const [impactStats, setImpactStats] = useState<ImpactStats>({ started: 0, completed: 0, verified: 0, areas: 0 });
  const [showPicker, setShowPicker] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const recentSurprisesRef = useRef<string[]>([]);

  /* Which optional features are configured (decides what "Surprise me" can open) */
  useEffect(() => {
    let active = true;
    // Warm the school-lesson library in the background so lessons open instantly.
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (idle) idle(() => { loadLessonLibrary(); }); else setTimeout(() => { loadLessonLibrary(); }, 1500);
    fetch('/api/system/generate?list=1', { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => { if (active && Array.isArray(data?.topics)) setSavedTopics(data.topics); })
      .catch(() => undefined);
    fetch('/api/system/articles', { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.articles)) {
          setPublishedTitles(data.articles.map((a: { title?: string }) => a.title).filter(Boolean));
        }
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const handler = () => setFeedbackOpen(true);
    window.addEventListener('tb-feedback-open', handler);
    return () => window.removeEventListener('tb-feedback-open', handler);
  }, []);

  function closeFeedback() {
    setFeedbackOpen(false);
  }

  /* Load progress on mount.
     1. Restore what this device already has (works for guests and offline).
     2. If signed in, let the cloud copy take over, then mirror it locally.
     Saving effects wait for isLoading=false so the empty initial state can
     never overwrite stored progress. */
  useEffect(() => {
    let isMounted = true;

    const readJSON = <T,>(key: string, fallback: T): T => {
      try {
        const raw = localStorage.getItem(key);
        return raw ? (JSON.parse(raw) as T) : fallback;
      } catch {
        return fallback;
      }
    };
    const readInt = (key: string, fallback: number) => {
      const value = parseInt(localStorage.getItem(key) || '', 10);
      return Number.isFinite(value) ? value : fallback;
    };

    type ProgressSnapshot = {
      xp: number;
      streak: number;
      quizzesCompleted: number;
      perfectQuizzes: number;
      backpack: SavedArticle[];
      history: ReadHistoryItem[];
      topicMastery: Record<string, TopicMastery>;
      achievements: Record<string, number>;
    };

    const apply = (p: ProgressSnapshot) => {
      setUserXP(p.xp);
      setUserLevel(Math.floor(p.xp / 100) + 1);
      setStreakCount(p.streak);
      setQuizzesCompleted(p.quizzesCompleted);
      setPerfectQuizzes(p.perfectQuizzes);
      setSavedArticles(Array.isArray(p.backpack) ? p.backpack : []);
      setReadHistory(Array.isArray(p.history) ? p.history : []);
      setTopicMastery(p.topicMastery || {});
      setAchievements(ALL_ACHIEVEMENTS.map((a) => ({ ...a, unlockedAt: p.achievements?.[a.id] })));
    };

    const local: ProgressSnapshot = {
      xp: readInt('tb-xp', 0),
      streak: readInt('tb-streak', 1),
      quizzesCompleted: readInt('tb-quizzes-completed', 0),
      perfectQuizzes: readInt('tb-perfect-quizzes', 0),
      backpack: readJSON<SavedArticle[]>('tb-backpack', []),
      history: readJSON<ReadHistoryItem[]>('tb-history', []),
      topicMastery: readJSON<Record<string, TopicMastery>>('tb-topic-mastery', {}),
      achievements: readJSON<Record<string, number>>('tb-achievements', {}),
    };
    // Browser storage only exists on the client, so progress is restored after the
    // server-rendered first paint (reading it during render would break hydration).
    /* eslint-disable react-hooks/set-state-in-effect */
    apply(local);
    setSettings({ ...DEFAULT_SETTINGS, ...readJSON<Partial<UserSettings>>('tb-settings', {}) });
    setImpactStats(readCachedStats());
    recordActiveDay();
    // Shared class device: ask who is learning once per session. New learners get a short tour.
    try {
      const shared = !isSignedIn() && getProfiles().length > 1 && !sessionStorage.getItem(PICKED_THIS_SESSION);
      setShowPicker(shared);
      setShowOnboarding(!shared && !localStorage.getItem(ONBOARDED_KEY));
    } catch { /* storage blocked: skip both */ }
    /* eslint-enable react-hooks/set-state-in-effect */

    const signedIn = Boolean(localStorage.getItem('tb-user-id'));
    if (!signedIn) {
      setIsLoading(false);
      return;
    }

    (async () => {
      try {
        const { fetchCloudProgress } = await import('./cloudSync');
        const cloud = await fetchCloudProgress();
        if (!isMounted) return;
        const merged: ProgressSnapshot = {
          xp: cloud.xp ?? local.xp,
          streak: cloud.streak ?? local.streak,
          quizzesCompleted: cloud.quizzesCompleted ?? local.quizzesCompleted,
          perfectQuizzes: cloud.perfectQuizzes ?? local.perfectQuizzes,
          backpack: cloud.backpack ?? local.backpack,
          history: cloud.history ?? local.history,
          topicMastery: cloud.topicMastery ?? local.topicMastery,
          achievements: { ...local.achievements, ...(cloud.achievements || {}) },
        };
        apply(merged);
      } catch (e) {
        // Signed-out cookie or no database: keep the local progress already applied.
        console.warn('Cloud progress unavailable, using this device only:', e);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  /* Fade out the splash screen (rendered by layout.tsx) once the app is ready.
     The first visit in a session keeps it for about a second from page start so
     the animation can finish; it never adds time if loading was already slower. */
  useEffect(() => {
    if (isLoading) return;
    const splash = document.getElementById('tb-splash');
    if (!splash) return;
    let seen = false;
    try { seen = sessionStorage.getItem('tb-splash-seen') === '1'; } catch { /* ignore */ }
    // Long enough to enjoy the logo on the first visit, short on reloads; never adds time if loading was slower.
    const wait = Math.max(0, (seen ? 1200 : 2600) - performance.now());
    const close = () => {
      splash.classList.add('is-done');
      try { sessionStorage.setItem('tb-splash-seen', '1'); } catch { /* ignore */ }
    };
    splash.dataset.ready = '1';
    splash.addEventListener('click', close, { once: true });
    const timer = setTimeout(close, wait);
    return () => {
      clearTimeout(timer);
      splash.removeEventListener('click', close);
    };
  }, [isLoading]);

  /* Mirror progress to this device once loading has finished */
  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem('tb-backpack', JSON.stringify(savedArticles));
  }, [isLoading, savedArticles]);

  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem('tb-settings', JSON.stringify(settings));
  }, [isLoading, settings]);

  /* Persist reading history */
  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem('tb-history', JSON.stringify(readHistory));
  }, [isLoading, readHistory]);

  /* Check + unlock achievements */
  const checkAchievements = useCallback(
    (opts: {
      historyLen: number;
      streak: number;
      level: number;
      backpackLen: number;
      quizzes: number;
      perfects: number;
      categoriesExplored: number;
      completedDailyChallenge: boolean;
      impact: ImpactStats;
      persist: boolean;
    }) => {
      setAchievements((prev) => {
        const unlocked: Record<string, number> = {};
        prev.forEach((a) => { if (a.unlockedAt) unlocked[a.id] = a.unlockedAt; });
        const now = Date.now();
        const tryUnlock = (id: string, condition: boolean) => {
          if (condition && !unlocked[id]) unlocked[id] = now;
        };
        tryUnlock('first_read',      opts.historyLen >= 1);
        tryUnlock('read_10',         opts.historyLen >= 10);
        tryUnlock('read_25',         opts.historyLen >= 25);
        tryUnlock('read_50',         opts.historyLen >= 50);
        tryUnlock('streak_3',        opts.streak >= 3);
        tryUnlock('streak_7',        opts.streak >= 7);
        tryUnlock('streak_30',       opts.streak >= 30);
        tryUnlock('all_categories',  opts.categoriesExplored >= 9);
        tryUnlock('backpack_5',      opts.backpackLen >= 5);
        tryUnlock('backpack_20',     opts.backpackLen >= 20);
        tryUnlock('quiz_1',          opts.quizzes >= 1);
        tryUnlock('quiz_5',          opts.quizzes >= 5);
        tryUnlock('quiz_perfect',    opts.perfects >= 1);
        tryUnlock('quiz_perfect_3',  opts.perfects >= 3);
        tryUnlock('level_5',         opts.level >= 5);
        tryUnlock('level_10',        opts.level >= 10);
        tryUnlock('daily_challenge', opts.completedDailyChallenge);
        tryUnlock('impact_first',    opts.impact.started >= 1);
        tryUnlock('impact_complete', opts.impact.completed >= 1);
        tryUnlock('impact_3',        opts.impact.completed >= 3);
        tryUnlock('impact_verified', opts.impact.verified >= 1);
        if (opts.persist) localStorage.setItem('tb-achievements', JSON.stringify(unlocked));
        return ALL_ACHIEVEMENTS.map((a) => ({ ...a, unlockedAt: unlocked[a.id] }));
      });
    },
    []
  );

  /* Fire achievement checks whenever any tracked stat changes.
     Unlock times are stored, so this syncs derived badges with browser storage. */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    checkAchievements({
      historyLen:          readHistory.length,
      categoriesExplored:  exploredCategories.size,
      streak:              streakCount,
      level:               userLevel,
      backpackLen:         savedArticles.length,
      quizzes:             quizzesCompleted,
      perfects:            perfectQuizzes,
      completedDailyChallenge: false,
      impact:              impactStats,
      persist: !isLoading,
    });
  // checkAchievements identity is stable (useCallback [])
  }, [checkAchievements, isLoading, readHistory.length, exploredCategories.size, streakCount,
      userLevel, savedArticles.length, quizzesCompleted, perfectQuizzes, impactStats]);

  /* Sync progress to cloud whenever any tracked state changes */
  useEffect(() => {
    if (isLoading) return; // Don't save while loading

    if (!localStorage.getItem('tb-user-id')) return;

    import('./cloudSync').then(({ saveCloudProgress }) => {
      saveCloudProgress({
        xp: userXP,
        streak: streakCount,
        achievements: Object.fromEntries(achievements.filter(a => a.unlockedAt).map(a => [a.id, a.unlockedAt as number])),
        history: readHistory,
        backpack: savedArticles,
        quizzesCompleted,
        perfectQuizzes,
        topicMastery,
      }).catch(e => {
        console.error('Cloud progress save failed', e);
      });
    });
  }, [isLoading, userXP, streakCount, achievements, readHistory, savedArticles, quizzesCompleted, perfectQuizzes, topicMastery]);

  /* Periodic cloud sync (fallback to ensure data persists) */
  useEffect(() => {
    if (isLoading) return;
    
    if (!localStorage.getItem('tb-user-id')) return;

    // Sync to cloud every 30 seconds as insurance
    const intervalId = setInterval(() => {
      import('./cloudSync').then(({ saveCloudProgress }) => {
        saveCloudProgress({
          xp: userXP,
          streak: streakCount,
          achievements: Object.fromEntries(achievements.filter(a => a.unlockedAt).map(a => [a.id, a.unlockedAt as number])),
          history: readHistory,
          backpack: savedArticles,
          quizzesCompleted,
          perfectQuizzes,
          topicMastery,
        }).catch(e => {
          console.warn('Periodic cloud sync failed (will retry)', e);
        });
      });
    }, 30000); // Every 30 seconds

    return () => clearInterval(intervalId);
  }, [isLoading, userXP, streakCount, achievements, readHistory, savedArticles, quizzesCompleted, perfectQuizzes, topicMastery]);

  // Touch streak on any activity (topic open, random, search)
  const touchStreak = useCallback(() => {
    const now = Date.now();
    const storedLastActive = localStorage.getItem('tb-streak-last-active');
    const storedStreak = localStorage.getItem('tb-streak');

    // First time action: initialize streak
    if (!storedLastActive || !storedStreak) {
      localStorage.setItem('tb-streak', '1');
      localStorage.setItem('tb-streak-last-active', now.toString());
      setStreakCount(1);
      return;
    }

    const lastActive = parseInt(storedLastActive, 10);
    const diffHours = (now - lastActive) / (1000 * 60 * 60);

    if (diffHours >= 24 && diffHours < 48) {
      // New day of activity — increment
      const newStreak = parseInt(storedStreak, 10) + 1;
      setStreakCount(newStreak);
      localStorage.setItem('tb-streak', newStreak.toString());
    } else if (diffHours >= 48) {
      // Broke — reset
      setStreakCount(1);
      localStorage.setItem('tb-streak', '1');
    }
    // Always update last active time
    localStorage.setItem('tb-streak-last-active', now.toString());
  }, []);

  const handleEarnXP = useCallback((result: QuizResult) => {
    const newXP = userXP + result.xpEarned;
    const newLevel = Math.floor(newXP / 100) + 1;
    setUserXP(newXP);
    localStorage.setItem('tb-xp', newXP.toString());
    localStorage.setItem('tb-level', newLevel.toString());
    if (newLevel > userLevel) {
      setUserLevel(newLevel);
      setLevelUpToast(newLevel);
    }
    // Track quiz completion
    setQuizzesCompleted(prev => {
      const next = prev + 1;
      localStorage.setItem('tb-quizzes-completed', next.toString());
      return next;
    });
    if (result.isPerfect) {
      setPerfectQuizzes(prev => {
        const next = prev + 1;
        localStorage.setItem('tb-perfect-quizzes', next.toString());
        return next;
      });
    }
    const masteryKey = currentArticle?.topicId || currentArticle?.title;
    if (masteryKey) {
      setTopicMastery(prev => {
        const next = {
          ...prev,
          [masteryKey]: updateTopicMastery(prev[masteryKey], result),
        };
        localStorage.setItem('tb-topic-mastery', JSON.stringify(next));
        return next;
      });
    }
  }, [currentArticle, userLevel, userXP]);

  /* XP from ImpactLab stages (not a quiz, so quiz stats are untouched) */
  const handleImpactXP = useCallback((amount: number) => {
    const newXP = userXP + amount;
    const newLevel = Math.floor(newXP / 100) + 1;
    setUserXP(newXP);
    localStorage.setItem('tb-xp', newXP.toString());
    localStorage.setItem('tb-level', newLevel.toString());
    if (newLevel > userLevel) {
      setUserLevel(newLevel);
      setLevelUpToast(newLevel);
    }
    touchStreak();
  }, [touchStreak, userXP, userLevel]);

  const handleImpactStats = useCallback((stats: ImpactStats) => {
    setImpactStats((prev) =>
      prev.started === stats.started && prev.completed === stats.completed && prev.verified === stats.verified && prev.areas === stats.areas
        ? prev
        : stats
    );
  }, []);

  const openImpactLab = useCallback(() => {
    setViewState(ViewState.IMPACTLAB);
    setCurrentArticle(null);
    setErrorMsg(null);
    setSearchFilter('');
  }, []);

  useEffect(() => {
    window.addEventListener('tb-impactlab-open', openImpactLab);
    return () => window.removeEventListener('tb-impactlab-open', openImpactLab);
  }, [openImpactLab]);

  const toggleSaveFilter = useCallback((article: Article) => {
    setSavedArticles(prev => {
        const exists = prev.find(a => a.title === article.title);
        if (exists) {
            return prev.filter(a => a.title !== article.title);
        } else {
            return [...prev, {
                title: article.title,
                category: article.category,
                dateAdded: Date.now()
            }];
        }
    });
  }, []);

  const removeFromBackpackByName = useCallback((title: string) => {
      setSavedArticles(prev => prev.filter(a => a.title !== title));
  }, []);

  /* Force light theme for ThinkBox */
  useEffect(() => {
    const prev = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', 'light');
    return () => {
      if (prev) document.documentElement.setAttribute('data-theme', prev);
    };
  }, []);

  /* Scroll to top on view change */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [viewState, currentArticle]);

  const handleTopicSelect = useCallback(
    async (topic: string, options?: { alternatives?: string[]; loadingMessage?: string }) => {
      setLastTopic(topic);
      setLoaderMessage(options?.loadingMessage || 'Opening your topic…');
      setViewState(ViewState.LOADING);
      setErrorMsg(null);
      setSearchFilter('');
      try {
        touchStreak();
        // Saved items and history store an article's *title*; map it back to the
        // query that originally opened it (e.g. "The Yoruba" -> "Yoruba").
        let queryMap: Record<string, string> = {};
        try {
          queryMap = JSON.parse(localStorage.getItem('tb-topic-queries') || '{}');
        } catch {
          queryMap = {};
        }
        // Try the topic first, then any alternatives (used by "Surprise me").
        const candidates = [topic, ...(options?.alternatives || [])];
        let article: Article | null = null;
        let query = topic;
        let lastError: unknown = null;
        for (const candidate of candidates) {
          query = queryMap[candidate] || candidate;
          try {
            article = await fetchArticle(query);
            setLastTopic(candidate);
            break;
          } catch (candidateError) {
            lastError = candidateError;
          }
        }
        if (!article) throw lastError || new Error('Something went wrong. Please try again.');
        if (article.title && article.title !== query) {
          try {
            const entries = Object.entries({ ...queryMap, [article.title]: query }).slice(-300);
            localStorage.setItem('tb-topic-queries', JSON.stringify(Object.fromEntries(entries)));
          } catch {
            /* storage full: reopening by title still falls back to the title */
          }
        }
        setCurrentArticle(article);
        // Record in history (max 50, no duplicates — push to end)
        setReadHistory(prev => {
          const filtered = prev.filter(h => h.title !== article.title);
          const next = [...filtered, { title: article.title, category: article.category, readAt: Date.now() }].slice(-50);
          localStorage.setItem('tb-history', JSON.stringify(next));
          return next;
        });
        setExploredCategories((prev) => {
          const next = new Set(prev);
          next.add(article.category);
          return next;
        });
        setViewState(ViewState.ARTICLE);
      } catch (err: unknown) {
        console.error(err);
        setErrorMsg(err instanceof Error && err.message ? err.message : 'Something went wrong. Please try again.');
        setViewState(ViewState.ERROR);
      }
    },
    [touchStreak]
  );

  const goHome = useCallback(() => {
    setViewState(ViewState.HOME);
    setCurrentArticle(null);
    setErrorMsg(null);
    setSearchFilter('');
    setSelectedCategory(null);
    setSelectedSubcategoryId(null);
  }, []);

  const handleHomeCategoryChange = useCallback((cat: Category) => {
    setHomeCategory(cat);
  }, []);

  const handleRandomTopic = useCallback(() => {
    // Only pick things that open instantly: hand-written articles, every school lesson,
    // saved (pre-generated) articles and published repository articles.
    const pool = getOfflineSurprisePool([...savedTopics, ...publishedTitles]);
    const [first, ...alternatives] = pickSurprises(pool, recentSurprisesRef.current, 3);
    if (!first) return;
    recentSurprisesRef.current = [first, ...recentSurprisesRef.current].slice(0, 12);
    handleTopicSelect(first, { alternatives, loadingMessage: 'Picking a surprise for you…' });
  }, [handleTopicSelect, savedTopics, publishedTitles]);

  const onBackpackClick = useCallback(() => {
      setViewState(ViewState.BACKPACK);
      setCurrentArticle(null);
  }, []);

  const onProfileClick = useCallback(() => {
      setViewState(ViewState.PROFILE);
      setCurrentArticle(null);
  }, []);

  const getCategoryBg = (category: string) => {
    switch (category) {
      case Category.ANIMALS: return 'tb-bg-forest';
      case Category.SCIENCE: return 'tb-bg-space';
      case Category.HISTORY: return 'tb-bg-history';
      case Category.PEOPLE: return 'tb-bg-sunset';
      case Category.WORLD: return 'tb-bg-ocean';
      case Category.ARTS: return 'tb-bg-pastel';
      case Category.SPORTS: return 'tb-bg-stadium';
      case Category.TECH: return 'tb-bg-cyber';
      case Category.READING: return 'tb-bg-library';
      default: return 'tb-bg-default';
    }
  };

  const getBackgroundClass = () => {
    if (viewState === ViewState.HOME) {
      return getCategoryBg(homeCategory);
    }
    if (viewState !== ViewState.ARTICLE || !currentArticle) return 'tb-bg-default';
    
    const title = currentArticle.title.toLowerCase();
    const category = currentArticle.category;

    if (title.includes('ocean') || title.includes('sea') || title.includes('marine') || title.includes('water')) {
      return 'tb-bg-ocean';
    }
    if (title.includes('space') || title.includes('star') || title.includes('planet') || title.includes('galaxy') || title.includes('moon') || title.includes('sun')) {
      return 'tb-bg-space';
    }

    return getCategoryBg(category);
  };

  const bgClass = getBackgroundClass();

  return (
    <div 
      style={{ minHeight: '100vh', position: 'relative' }} 
      data-tb-bg={bgClass.replace('tb-bg-', '')}
      data-tb-text-size={settings.textSize}
      data-tb-font={settings.dyslexicFont ? 'dyslexic' : 'default'}
    >
      {/* Dynamic Background Layer */}
      <div className={`tb-bg-layer ${bgClass}`} />

      {/* Navbar */}
      {levelUpToast && (
        <LevelUpToast level={levelUpToast} onDone={() => setLevelUpToast(null)} />
      )}

      {showPicker && (
        <LearnerPicker
          variant="overlay"
          onClose={() => {
            setShowPicker(false);
            try { if (!localStorage.getItem(ONBOARDED_KEY)) setShowOnboarding(true); } catch { /* ignore */ }
          }}
        />
      )}
      {!showPicker && showOnboarding && (
        <Onboarding onDone={(openLab) => { setShowOnboarding(false); if (openLab) openImpactLab(); }} />
      )}

      <div className="tb-system-root">
        <SystemErrorBoundary>
          <Header
            onSearch={handleTopicSelect}
            onHome={goHome}
            onRandom={handleRandomTopic}
            onBackpack={onBackpackClick}
            onProfile={onProfileClick}
            searchFilter={searchFilter}
            onSearchFilterChange={setSearchFilter}
            streakCount={streakCount}
            userXP={userXP}
            userLevel={userLevel}
            settings={settings}
            onSettingsUpdate={setSettings}
            unlockedAchievementsCount={achievements.filter(a => a.unlockedAt).length}
            isHome={viewState === ViewState.HOME}
          />
          <main className={`tb-system-main ${viewState === ViewState.HOME ? 'tb-system-main--home' : ''}`}>
          {/* Offline/Local AI status badge — fixed bottom-right */}
          <AIModelStatus alwaysShow={false} />
            <AssistantPanel article={currentArticle} userLevel={userLevel} />
            <DictionaryPanel />
            {/* Feedback Modal */}
            {feedbackOpen && (
              <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: 'rgba(0,0,0,0.18)',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <div style={{ maxWidth: 420, width: '100%', background: '#fff', borderRadius: 18, boxShadow: '0 8px 32px #0002', padding: 0, position: 'relative' }}>
                  <button
                    onClick={closeFeedback}
                    style={{ position: 'absolute', top: 12, right: 12, background: 'none', border: 'none', fontSize: 22, color: '#777', cursor: 'pointer', zIndex: 2 }}
                    aria-label="Close feedback form"
                  >×</button>
                  <div style={{ padding: '24px 0 0 0' }}>
                    {/* FeedbackForm component */}
                    <FeedbackForm onClose={closeFeedback} />
                  </div>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="tb-error-view">
                <AlertCircle size={32} className="text-red-500 mb-2" />
                <p
                  style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    marginBottom: '24px',
                    lineHeight: 1.6,
                  }}
                >
                  {errorMsg}
                </p>
                <div className="tb-error-actions">
                  {lastTopic && (
                    <button
                      type="button"
                      className="tb-error-btn tb-error-btn--primary"
                      onClick={() => handleTopicSelect(lastTopic)}
                    >
                      Try again
                    </button>
                  )}
                  <button type="button" className="tb-error-btn" onClick={goHome}>
                    Back to home
                  </button>
                </div>
              </div>
            )}

            {viewState === ViewState.LOADING && <Loader message={loaderMessage} />}

            {viewState === ViewState.HOME && (
              <HomeView
                onTopicClick={handleTopicSelect}
                searchFilter={searchFilter}
                exploredCategories={exploredCategories}
                onCategoryChange={handleHomeCategoryChange}
                readHistory={readHistory}
                onImpactLab={openImpactLab}
                onCategoryClick={(category: Category, subcategoryId?: string) => {
                  setSelectedCategory(category);
                  setSelectedSubcategoryId(subcategoryId || null);
                  setViewState(ViewState.SUBCATEGORIES);
                }}
              />
            )}

            {viewState === ViewState.SUBCATEGORIES && selectedCategory && (
              <SubcategoryView
                category={selectedCategory}
                subcategories={SUBCATEGORIES_DATA[selectedCategory] || []}
                initialSubcategoryId={selectedSubcategoryId || undefined}
                onTopicClick={(topic: string) => {
                  handleTopicSelect(topic);
                }}
                onBack={() => {
                  setSelectedCategory(null);
                  setSelectedSubcategoryId(null);
                  setViewState(ViewState.HOME);
                }}
              />
            )}

            {viewState === ViewState.ARTICLE && currentArticle && (
              <ArticleView 
                  article={currentArticle} 
                  onTopicClick={handleTopicSelect}
                  onBack={goHome}
                  isSaved={!!savedArticles.find(a => a.title === currentArticle.title)}
                  onToggleSave={() => toggleSaveFilter(currentArticle)}
                  topicMastery={topicMastery[currentArticle.topicId || currentArticle.title]}
                  onEarnXP={handleEarnXP}
              />
            )}

            {viewState === ViewState.PROFILE && (
              <ProfileView
                userName={(() => { try { const u = localStorage.getItem('tb-username'); return u || 'Explorer'; } catch { return 'Explorer'; } })()}
                userXP={userXP}
                userLevel={userLevel}
                streakCount={streakCount}
                savedArticles={savedArticles}
                readHistory={readHistory}
                achievements={achievements}
                quizzesCompleted={quizzesCompleted}
                perfectQuizzes={perfectQuizzes}
                topicMastery={topicMastery}
                onBack={goHome}
              />
            )}

            {viewState === ViewState.IMPACTLAB && (
              <ImpactLabView
                onBack={goHome}
                onOpenTopic={(query) => handleTopicSelect(query)}
                onEarnXP={handleImpactXP}
                onStatsChange={handleImpactStats}
              />
            )}

            {viewState === ViewState.BACKPACK && (
                <BackpackView 
                    savedArticles={savedArticles}
                    onTopicClick={handleTopicSelect}
                    onRemove={removeFromBackpackByName}
                    onBack={goHome}
                />
            )}
          </main>
          </SystemErrorBoundary>
        </div>
    </div>
  );
}
