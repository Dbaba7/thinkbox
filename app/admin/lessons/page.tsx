'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { Article } from '@/app/system/types';
import './lessons.css';

type Status = 'draft' | 'approved' | 'rejected';
interface LessonEntry {
  key: string;
  query: string;
  grade: number;
  subject: string;
  lessonTitle: string;
  status: Status;
  model?: string;
  draftedAt?: string;
  reviewedAt?: string;
  reviewNote?: string;
  checks?: { structure: string[]; quiz: string[] };
  lesson: Article;
}

const STATUS_LABEL: Record<Status, string> = { draft: 'Needs review', approved: 'Approved', rejected: 'Rejected' };

export default function LessonReviewPage() {
  const [lessons, setLessons] = useState<LessonEntry[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | Status | 'flagged'>('draft');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [edited, setEdited] = useState<Article | null>(null);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/lessons', { cache: 'no-store' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not load lessons.');
      setLessons(data.lessons);
      setLoadError(null);
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : 'Could not load lessons.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initial data fetch on mount; state is only set after the network response.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const isFlagged = (entry: LessonEntry) => Boolean(entry.checks && (entry.checks.structure.length || entry.checks.quiz.length));
  const visible = useMemo(
    () => lessons.filter((entry) => (filter === 'all' ? true : filter === 'flagged' ? isFlagged(entry) && entry.status === 'draft' : entry.status === filter)),
    [lessons, filter]
  );
  const counts = useMemo(() => ({
    draft: lessons.filter((l) => l.status === 'draft').length,
    approved: lessons.filter((l) => l.status === 'approved').length,
    rejected: lessons.filter((l) => l.status === 'rejected').length,
    flagged: lessons.filter((l) => l.status === 'draft' && isFlagged(l)).length,
  }), [lessons]);

  const selected = lessons.find((entry) => entry.key === selectedKey) || null;

  const open = (entry: LessonEntry) => {
    setSelectedKey(entry.key);
    setEdited(structuredClone(entry.lesson));
    setNote(entry.reviewNote || '');
    setMessage(null);
  };

  const submit = async (action: 'save' | 'approve' | 'reject' | 'draft') => {
    if (!selected || !edited) return;
    setSaving(true);
    setMessage(null);
    try {
      const response = await fetch('/api/admin/lessons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: selected.key, action, lesson: edited, note }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not save.');
      setLessons((prev) => prev.map((entry) => (entry.key === selected.key ? data.lesson : entry)));
      setMessage(action === 'approve' ? 'Approved. Learners now see this lesson without the draft notice.' : action === 'reject' ? 'Rejected. Learners will not see this draft.' : 'Saved.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save.');
    } finally {
      setSaving(false);
    }
  };

  const updateSection = (i: number, content: string) =>
    setEdited((prev) => prev && { ...prev, sections: prev.sections.map((s, j) => (j === i ? { ...s, content } : s)) });
  const updateQuiz = (i: number, patch: Partial<NonNullable<Article['quiz']>[number]>) =>
    setEdited((prev) => prev && { ...prev, quiz: (prev.quiz || []).map((q, j) => (j === i ? { ...q, ...patch } : q)) });

  return (
    <main className="lr">
      <header className="lr-head">
        <div>
          <h1>Lesson review</h1>
          <p>
            AI-drafted school lessons waiting for a teacher. Read each one, fix anything wrong, then approve or reject it.
            Changes save to <code>content/lessons</code>; commit those files to publish them.
          </p>
        </div>
        <Link href="/system" className="lr-link">Open ThinkBox</Link>
      </header>

      {loading && <p className="lr-empty">Loading lessons…</p>}
      {loadError && <p className="lr-error" role="alert">{loadError}</p>}

      {!loading && !loadError && (
        <div className="lr-layout">
          <aside className="lr-list" aria-label="Lessons">
            <div className="lr-filters" role="tablist" aria-label="Filter lessons">
              {([['draft', `Needs review (${counts.draft})`], ['flagged', `Flagged (${counts.flagged})`], ['approved', `Approved (${counts.approved})`], ['rejected', `Rejected (${counts.rejected})`], ['all', `All (${lessons.length})`]] as const).map(([value, label]) => (
                <button key={value} type="button" role="tab" aria-selected={filter === value} className={filter === value ? 'is-active' : ''} onClick={() => setFilter(value)}>
                  {label}
                </button>
              ))}
            </div>
            {visible.length === 0 && (
              <p className="lr-empty">{lessons.length === 0 ? 'No drafts yet. Run npm run draft:lessons.' : 'Nothing in this list.'}</p>
            )}
            <ul>
              {visible.map((entry) => (
                <li key={entry.key}>
                  <button type="button" className={entry.key === selectedKey ? 'is-selected' : ''} onClick={() => open(entry)}>
                    <span className="lr-meta">Grade {entry.grade} · {entry.subject}</span>
                    <strong>{entry.lessonTitle}</strong>
                    <span className={`lr-status lr-status--${entry.status}`}>
                      {STATUS_LABEL[entry.status]}{isFlagged(entry) && entry.status === 'draft' ? ' · check flagged items' : ''}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <section className="lr-detail" aria-label="Lesson editor">
            {!selected || !edited ? (
              <p className="lr-empty">Choose a lesson on the left to review it.</p>
            ) : (
              <>
                <div className="lr-detail-head">
                  <span className="lr-meta">{selected.query} · drafted {selected.draftedAt ? new Date(selected.draftedAt).toLocaleDateString() : '—'} with {selected.model || 'AI'}</span>
                  <span className={`lr-status lr-status--${selected.status}`}>{STATUS_LABEL[selected.status]}</span>
                </div>

                {isFlagged(selected) && (
                  <div className="lr-flags" role="note">
                    <strong>Check these first</strong>
                    <ul>
                      {[...(selected.checks?.structure || []), ...(selected.checks?.quiz || [])].map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                )}

                <label className="lr-field">
                  <span>Title</span>
                  <input value={edited.title} onChange={(e) => setEdited({ ...edited, title: e.target.value })} />
                </label>
                <label className="lr-field">
                  <span>Lesson objectives</span>
                  <textarea rows={3} value={edited.intro} onChange={(e) => setEdited({ ...edited, intro: e.target.value })} />
                </label>
                <label className="lr-field">
                  <span>Key memory rule</span>
                  <textarea rows={2} value={edited.funFact} onChange={(e) => setEdited({ ...edited, funFact: e.target.value })} />
                </label>

                {edited.sections.map((section, i) => (
                  <label className="lr-field" key={i}>
                    <span>{section.subtitle}</span>
                    <textarea rows={8} value={section.content} onChange={(e) => updateSection(i, e.target.value)} />
                  </label>
                ))}

                <h2>Quiz</h2>
                {(edited.quiz || []).map((q, i) => (
                  <fieldset className="lr-quiz" key={i}>
                    <legend>Question {i + 1}</legend>
                    <textarea rows={2} aria-label={`Question ${i + 1}`} value={q.question} onChange={(e) => updateQuiz(i, { question: e.target.value })} />
                    {q.options.map((option, j) => (
                      <div className="lr-option" key={j}>
                        <input
                          type="radio"
                          name={`correct-${i}`}
                          checked={q.correctAnswer === j}
                          onChange={() => updateQuiz(i, { correctAnswer: j })}
                          aria-label={`Mark option ${j + 1} as the correct answer`}
                        />
                        <input
                          value={option}
                          aria-label={`Question ${i + 1} option ${j + 1}`}
                          onChange={(e) => updateQuiz(i, { options: q.options.map((o, k) => (k === j ? e.target.value : o)) })}
                        />
                      </div>
                    ))}
                    <label className="lr-field">
                      <span>Explanation</span>
                      <textarea rows={2} value={q.explanation} onChange={(e) => updateQuiz(i, { explanation: e.target.value })} />
                    </label>
                  </fieldset>
                ))}

                <label className="lr-field">
                  <span>Reviewer note (optional)</span>
                  <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Checked against the JSS 2 scheme of work." />
                </label>

                {message && <p className="lr-message" role="status">{message}</p>}
                <div className="lr-actions">
                  <button type="button" className="lr-btn lr-btn--primary" disabled={saving} onClick={() => submit('approve')}>Approve</button>
                  <button type="button" className="lr-btn" disabled={saving} onClick={() => submit('save')}>Save changes</button>
                  <button type="button" className="lr-btn lr-btn--danger" disabled={saving} onClick={() => submit('reject')}>Reject</button>
                  {selected.status !== 'draft' && (
                    <button type="button" className="lr-btn" disabled={saving} onClick={() => submit('draft')}>Move back to review</button>
                  )}
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
