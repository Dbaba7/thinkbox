import React, { useEffect, useState } from 'react';
import { ACADEMIC_CURRICULUM } from '../curriculum';
import { CATEGORY_CONFIG, STATIC_TOPICS, SUBCATEGORIES_DATA } from '../constants';
import { Category, ReadHistoryItem, TopicPreview } from '../types';
import { ArrowRight, Sprout, BarChart3, Globe2 } from 'lucide-react';

interface HomeViewProps {
  onTopicClick: (topic: string) => void;
  searchFilter: string;
  exploredCategories: Set<string>;
  onCategoryChange?: (category: Category) => void;
  readHistory?: ReadHistoryItem[];
  onCategoryClick?: (category: Category, subcategoryId?: string) => void;
  onImpactLab?: () => void;
}

type PublishedTopic = {
  topicId: string;
  title: string;
  category: string;
  intro: string;
};

export const HomeView: React.FC<HomeViewProps> = ({
  onTopicClick,
  searchFilter,
  exploredCategories,
  onCategoryClick,
  onImpactLab,
}) => {
  const orderedCategories: Category[] = [
    Category.ANIMALS,
    Category.SCIENCE,
    Category.SPORTS,
    Category.ARTS,
    Category.READING,
    Category.PEOPLE,
    Category.WORLD,
    Category.HISTORY,
    Category.TECH,
  ];

  const leftCategories = orderedCategories.slice(0, 5);
  const rightCategories = orderedCategories.slice(5);

  const categoryDisplayNames: Record<Category, string> = {
    [Category.ANIMALS]: 'Animals & Nature',
    [Category.SCIENCE]: 'Science & Space',
    [Category.SPORTS]: 'Sports & Games',
    [Category.ARTS]: 'Arts & Music',
    [Category.READING]: 'Reading & Stories',
    [Category.PEOPLE]: 'People & Leaders',
    [Category.WORLD]: 'Places & Cultures',
    [Category.HISTORY]: 'History & Civilizations',
    [Category.TECH]: 'Technology & Innovation',
  };

  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ANIMALS);
  const [selectedGrade, setSelectedGrade] = useState(3);
  const [selectedCurriculumSubject, setSelectedCurriculumSubject] = useState<string | null>(null);
  const [publishedTopics, setPublishedTopics] = useState<PublishedTopic[]>([]);

  useEffect(() => {
    let mounted = true;
    fetch('/api/system/articles', { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (mounted && Array.isArray(data?.articles)) {
          setPublishedTopics(data.articles);
        }
      })
      .catch(() => undefined);
    return () => {
      mounted = false;
    };
  }, []);

  const normalizedQuery = searchFilter.trim().toLowerCase();

  const getCategoryTopics = (cat: Category) => {
    const staticTopics = (STATIC_TOPICS[cat] || []) as TopicPreview[];
    const published = publishedTopics
      .filter((topic) => topic.category === cat)
      .map((topic) => ({
        title: topic.title,
        category: topic.category,
        description: topic.intro,
      }));
    const seen = new Set<string>();
    return [...staticTopics, ...published].filter((topic) => {
      const key = topic.title.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };

  const isCategoryMatch = (cat: Category) => {
    if (!normalizedQuery) return true;
    if (
      cat.toLowerCase().includes(normalizedQuery) ||
      CATEGORY_CONFIG[cat].description.toLowerCase().includes(normalizedQuery)
    ) {
      return true;
    }

    return getCategoryTopics(cat).some(
      (topic) =>
        topic.title.toLowerCase().includes(normalizedQuery) ||
        topic.description.toLowerCase().includes(normalizedQuery)
    );
  };

  const chooseGrade = (grade: number) => {
    setSelectedGrade(grade);
    setSelectedCurriculumSubject(null);
  };

  const subcategoryMatches = (subcategory: { title: string; description: string; topics: string[] }) =>
    !normalizedQuery ||
    subcategory.title.toLowerCase().includes(normalizedQuery) ||
    subcategory.description.toLowerCase().includes(normalizedQuery) ||
    subcategory.topics.some((topic) => topic.toLowerCase().includes(normalizedQuery));

  const isSubjectMatch = (cat: Category) =>
    isCategoryMatch(cat) || (SUBCATEGORIES_DATA[cat] || []).some(subcategoryMatches);

  // While searching, jump to the first subject that has a match.
  const firstMatchingCategory = normalizedQuery ? orderedCategories.find(isSubjectMatch) : undefined;
  const shownCategory =
    normalizedQuery && !isSubjectMatch(selectedCategory) && firstMatchingCategory ? firstMatchingCategory : selectedCategory;

  const activeSubcategories = (SUBCATEGORIES_DATA[shownCategory] || []).filter(subcategoryMatches);
  const selectedCurriculum = ACADEMIC_CURRICULUM.find((curriculum) => curriculum.grade === selectedGrade);

  return (
    <div>
      {/* ── Hero Section ─────────────────────────────── */}
      <section className="tb-hero" aria-labelledby="hero-title">
        <div className="tb-hero-intro">
          <span className="tb-hero-kicker">The children&apos;s encyclopedia</span>
          <h1 id="hero-title" className="tb-hero-title">ThinkBox</h1>
          <p className="tb-hero-lede">Explore everything. Ask better questions. Find your next fascinating thing.</p>
        </div>

        <div className="tb-home-stage">
          <aside className="tb-stage-rail" aria-label="Explore subjects">
            {leftCategories.map((cat) => (
              <button
                key={cat}
                className={`tb-stage-category ${shownCategory === cat ? 'tb-stage-category--active' : ''} ${isSubjectMatch(cat) ? '' : 'tb-stage-category--dimmed'}`}
                onClick={() => setSelectedCategory(cat)}
                aria-label={`${categoryDisplayNames[cat]} category`}
                aria-pressed={shownCategory === cat}
              >
                <span className="tb-stage-category-icon" role="img" aria-hidden="true">{CATEGORY_CONFIG[cat].icon}</span>
                <span>{categoryDisplayNames[cat]}</span>
              </button>
            ))}
          </aside>

          <div className="tb-stage-center">
            <div className="tb-stage-menu" aria-label={`${categoryDisplayNames[shownCategory]} topics`}>
              <div className="tb-stage-menu-heading">
                <div>
                  <span className="tb-stage-menu-kicker">Explore subjects</span>
                  <h2>{categoryDisplayNames[shownCategory]}</h2>
                </div>
                <span className="tb-stage-menu-icon" aria-hidden="true">{CATEGORY_CONFIG[shownCategory].icon}</span>
              </div>
              <p className="tb-stage-menu-description">{CATEGORY_CONFIG[shownCategory].description}</p>
              {normalizedQuery && (
                <p className="tb-stage-search-note" role="status">
                  {activeSubcategories.length > 0
                    ? <>Showing topics that include &ldquo;{searchFilter.trim()}&rdquo;. Press Enter to open it as an article.</>
                    : <>No topics list &ldquo;{searchFilter.trim()}&rdquo; yet. Press Enter to search for it.</>}
                </p>
              )}
              <div className="tb-stage-topic-list">
                {activeSubcategories.map((subcategory) => (
                  <button
                    key={subcategory.id}
                    className="tb-stage-topic"
                    onClick={() => onCategoryClick?.(shownCategory, subcategory.id)}
                    aria-label={`Open ${subcategory.title}`}
                  >
                    <span>{subcategory.title}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="tb-stage-rail" aria-label="More subjects">
            {rightCategories.map((cat) => (
              <button
                key={cat}
                className={`tb-stage-category ${shownCategory === cat ? 'tb-stage-category--active' : ''} ${isSubjectMatch(cat) ? '' : 'tb-stage-category--dimmed'}`}
                onClick={() => setSelectedCategory(cat)}
                aria-label={`${categoryDisplayNames[cat]} category`}
                aria-pressed={shownCategory === cat}
              >
                <span className="tb-stage-category-icon" role="img" aria-hidden="true">{CATEGORY_CONFIG[cat].icon}</span>
                <span>{categoryDisplayNames[cat]}</span>
              </button>
            ))}
          </aside>
        </div>
      </section>

      {exploredCategories.size > 0 && (
        <p className="tb-encarta-footer-note">
          Explored categories today: {Array.from(exploredCategories).join(', ')}
        </p>
      )}

      {onImpactLab && (
        <section className="tb-il-entry" aria-labelledby="impactlab-title">
          <button type="button" className="tb-il-entry__card" onClick={onImpactLab}>
            <span className="tb-il-entry__emoji" aria-hidden="true"><Sprout size={30} strokeWidth={2.2} /></span>
            <span className="tb-il-entry__text">
              <span className="tb-il-entry__kicker">New · Real-world problem solving</span>
              <h2 id="impactlab-title">ThinkBox ImpactLab</h2>
              <p>Spot a real problem at school or at home, like waste, water or energy. Investigate it, plan a fix, take action and build your Impact Portfolio.</p>
            </span>
            <span className="tb-il-entry__cta">Open ImpactLab <ArrowRight size={18} aria-hidden="true" /></span>
          </button>
        </section>
      )}

      <section className="tb-curriculum" aria-labelledby="curriculum-title">
        <div className="tb-curriculum-heading">
          <div>
            <span className="tb-stage-menu-kicker">School learning path</span>
            <h2 id="curriculum-title">Academic Curriculum</h2>
            <p>Follow lessons from Grade 3 through Grade 12, alongside the ThinkBox encyclopedia.</p>
          </div>
          <span className="tb-curriculum-range">Grades 3–12</span>
        </div>

        <div className="tb-grade-picker" role="tablist" aria-label="Choose a grade">
          {ACADEMIC_CURRICULUM.map((curriculum) => (
            <button
              key={curriculum.grade}
              className={selectedGrade === curriculum.grade ? 'tb-grade-picker__button tb-grade-picker__button--active' : 'tb-grade-picker__button'}
              onClick={() => chooseGrade(curriculum.grade)}
              role="tab"
              aria-selected={selectedGrade === curriculum.grade}
            >
              {curriculum.grade}
            </button>
          ))}
        </div>

        {selectedCurriculum && (
          <div className="tb-curriculum-grid">
            {selectedCurriculum.subjects.map((subject) => (
              <article
                className={`tb-curriculum-card ${selectedCurriculumSubject === subject.name ? 'tb-curriculum-card--active' : ''}`}
                key={subject.name}
              >
                <span className="tb-curriculum-card__stage">{selectedCurriculum.stage}</span>
                <button
                  className="tb-curriculum-subject"
                  onClick={() => setSelectedCurriculumSubject(
                    selectedCurriculumSubject === subject.name ? null : subject.name
                  )}
                  aria-expanded={selectedCurriculumSubject === subject.name}
                >
                  <h3>{subject.name}</h3>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
                {selectedCurriculumSubject === subject.name && (
                  <div className="tb-curriculum-lessons" aria-label={`${subject.name} lessons`}>
                    {subject.lessons.map((lesson) => (
                      <button
                        className="tb-curriculum-lesson"
                        key={lesson.title}
                        onClick={() => onTopicClick(lesson.query)}
                        aria-label={`Open Grade ${selectedGrade} lesson: ${lesson.title}`}
                      >
                        <span>
                          <strong>{lesson.title}</strong>
                          <small>{lesson.description}</small>
                        </span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
          <section className="tb-schools" aria-labelledby="tb-schools-title">
        <div className="tb-schools__text">
          <span className="tb-stage-menu-kicker">For teachers &amp; schools</span>
          <h2 id="tb-schools-title">See how your class is learning</h2>
          <p>Track progress and ImpactLab projects, or explore where learning support is needed most.</p>
        </div>
        <div className="tb-schools__links">
          <a href="/teacher" className="tb-schools__link"><span><BarChart3 size={20} /></span><strong>Teacher dashboard</strong><small>Progress, approvals and reports</small><ArrowRight size={16} /></a>
          <a href="/insights" className="tb-schools__link"><span><Globe2 size={20} /></span><strong>Global insights</strong><small>Where learning is lost, worldwide</small><ArrowRight size={16} /></a>
        </div>
      </section>
    </div>
  );
};
