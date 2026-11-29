'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Lock, ShieldCheck, Printer, Users, BookOpen, Sprout, AlertTriangle, ChevronDown, BarChart3, Clock, CheckCircle2 } from 'lucide-react';
import { checkTeacherPin } from '../system/impact/aiClient';
import { listProjects } from '../system/impact/store';
import { buildImpactReport } from '../system/impact/report';
import { getGuide } from '../system/impact/knowledge';
import { STAGE_LABELS, type ImpactProject } from '../system/impact/types';
import { stageIndex } from '../system/impact/logic';
import { getActiveProfileId, getProfiles, readProfileData, type LearnerProfile } from '../system/profiles';
import type { TopicMastery, ReadHistoryItem } from '../system/types';

const SESSION_KEY = 'tb-teacher-ok';
const DAY = 86_400_000;

interface LearnerRow {
  profile: LearnerProfile;
  active: boolean;
  xp: number;
  level: number;
  quizzes: number;
  perfect: number;
  accuracy: number | null;
  topics: number;
  mastered: number;
  activeDays7: number;
  activeDays30: number;
  lastActive: number | null;
  inactive: boolean;
  badges: number;
  recent: ReadHistoryItem[];
  weakTopics: string[];
  projects: ImpactProject[];
}

const parse = <T,>(raw: string | undefined, fallback: T): T => { try { return raw ? (JSON.parse(raw) as T) : fallback; } catch { return fallback; } };

function buildRows(projects: ImpactProject[]): LearnerRow[] {
  const activeId = getActiveProfileId();
  const now = Date.now();
  return getProfiles().map((profile) => {
    const d = readProfileData(profile.id);
    const xp = parseInt(d['tb-xp'] || '0', 10) || 0;
    const mastery = parse<Record<string, TopicMastery>>(d['tb-topic-mastery'], {});
    const topics = Object.entries(mastery);
    const history = parse<ReadHistoryItem[]>(d['tb-history'], []);
    const days = parse<string[]>(d['tb-active-days'], []);
    const dayTimes = days.map((s) => new Date(`${s}T12:00:00`).getTime());
    const lastTimes = [
      ...dayTimes,
      ...history.map((h) => h.readAt),
      ...topics.map(([, m]) => m.lastAttemptAt),
      parseInt(d['tb-streak-last-active'] || '0', 10) || 0,
    ].filter(Boolean);
    return {
      profile,
      active: profile.id === activeId,
      xp,
      level: Math.floor(xp / 100) + 1,
      quizzes: parseInt(d['tb-quizzes-completed'] || '0', 10) || 0,
      perfect: parseInt(d['tb-perfect-quizzes'] || '0', 10) || 0,
      accuracy: topics.length ? Math.round((topics.reduce((s, [, m]) => s + (m.accuracy || 0), 0) / topics.length) * 100) : null,
      topics: topics.length,
      mastered: topics.filter(([, m]) => (m.level || 1) >= 3).length,
      activeDays7: dayTimes.filter((t) => now - t < 7 * DAY).length,
      activeDays30: dayTimes.filter((t) => now - t < 30 * DAY).length,
      lastActive: lastTimes.length ? Math.max(...lastTimes) : null,
      inactive: !lastTimes.length || now - Math.max(...lastTimes) > 7 * DAY,
      badges: Object.keys(parse<Record<string, number>>(d['tb-achievements'], {})).length,
      recent: [...history].sort((a, b) => b.readAt - a.readAt).slice(0, 5),
      weakTopics: topics.filter(([, m]) => (m.accuracy ?? 1) < 0.6).map(([t]) => t).slice(0, 4),
      projects: projects.filter((p) => (p.profileId || 'p-1') === profile.id),
    };
  });
}

const ago = (t: number | null) => {
  if (!t) return 'Never';
  const d = Math.floor((Date.now() - t) / DAY);
  return d <= 0 ? 'Today' : d === 1 ? 'Yesterday' : `${d} days ago`;
};

// ─── PIN gate ────────────────────────────────────────────────────────────────

const Gate: React.FC<{ onOk: () => void }> = ({ onOk }) => {
  const [pin, setPin] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <div className="td-gate">
      <form
        className="td-gate__card"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const r = await checkTeacherPin(pin);
          setBusy(false);
          if (!r.ok) { setErr(r.message || 'That PIN is not right.'); return; }
          sessionStorage.setItem(SESSION_KEY, '1');
          onOk();
        }}
      >
        <span className="td-gate__icon"><Lock size={22} /></span>
        <h1>Teacher dashboard</h1>
        <p>Learner progress, participation and ImpactLab projects for this device. Teachers only.</p>
        <label>
          <span>Teacher PIN</span>
          <input type="password" inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value)} autoFocus autoComplete="off" />
        </label>
        {err && <p className="td-err" role="alert">{err}</p>}
        <button type="submit" disabled={!pin || busy}><ShieldCheck size={18} /> {busy ? 'Checking…' : 'Open dashboard'}</button>
        <Link href="/system" className="td-link"><ArrowLeft size={15} /> Back to ThinkBox</Link>
      </form>
    </div>
  );
};

// ─── Dashboard ───────────────────────────────────────────────────────────────

export const TeacherDashboard: React.FC = () => {
  const [ok, setOk] = useState<boolean | null>(null);
  const [projects, setProjects] = useState<ImpactProject[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    // Session flag lives in browser storage, available only after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOk(sessionStorage.getItem(SESSION_KEY) === '1');
  }, []);
  useEffect(() => {
    if (!ok) return;
    listProjects().then(setProjects).catch(() => setProjects([]));
  }, [ok]);

  const rows = useMemo(() => (ok && projects ? buildRows(projects) : []), [ok, projects]);
  const report = useMemo(() => buildImpactReport(projects || []), [projects]);

  if (ok === null) return null;
  if (!ok) return <Gate onOk={() => setOk(true)} />;
  if (!projects) return <div className="td"><p className="td-muted td-pad">Loading…</p></div>;

  const names = new Map(rows.map((r) => [r.profile.id, r.profile.name]));
  const waiting = projects.filter((p) => p.planId && !p.approval && !p.completedAt);
  const toVerify = projects.filter((p) => p.completedAt && !p.verification);
  const inactive = rows.filter((r) => r.inactive);
  const struggling = rows.filter((r) => r.accuracy != null && r.accuracy < 60);
  const activeWeek = rows.filter((r) => r.activeDays7 > 0).length;
  const totalQuizzes = rows.reduce((s, r) => s + r.quizzes, 0);
  const accRows = rows.filter((r) => r.accuracy != null);
  const avgAcc = accRows.length ? Math.round(accRows.reduce((s, r) => s + (r.accuracy || 0), 0) / accRows.length) : null;

  return (
    <div className="td">
      <header className="td-top">
        <Link href="/system" className="td-link"><ArrowLeft size={16} /> ThinkBox</Link>
        <span className="td-brand">ThinkBox <b>Teacher</b></span>
        <div className="td-top__right">
          <Link href="/insights" className="td-btn td-btn--ghost">Insights</Link>
          <button type="button" className="td-btn td-btn--ghost" onClick={() => window.print()}><Printer size={16} /> Print report</button>
        </div>
      </header>

      <main className="td-main">
        <section className="td-intro">
          <h1>Class report</h1>
          <p>Learning outcomes, participation and sustainability action for the learners on this device. {new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
        </section>

        <section className="td-tiles">
          <div className="td-tile"><Users size={18} /><b>{rows.length}</b><span>learner{rows.length === 1 ? '' : 's'}</span><small>{activeWeek} active this week</small></div>
          <div className="td-tile"><BookOpen size={18} /><b>{totalQuizzes}</b><span>quizzes completed</span><small>{avgAcc != null ? `${avgAcc}% average score` : 'No quiz scores yet'}</small></div>
          <div className="td-tile"><Sprout size={18} /><b>{report.completed}</b><span>ImpactLab projects done</span><small>{report.started - report.completed} in progress · {report.verified} verified</small></div>
          <div className={`td-tile ${waiting.length ? 'is-alert' : ''}`}><Clock size={18} /><b>{waiting.length}</b><span>plans need approval</span><small>{toVerify.length} result{toVerify.length === 1 ? '' : 's'} to verify</small></div>
        </section>

        {(waiting.length > 0 || inactive.length > 0 || struggling.length > 0 || toVerify.length > 0) && (
          <section className="td-card">
            <h2><AlertTriangle size={18} /> Needs your attention</h2>
            <ul className="td-attn">
              {waiting.map((p) => <li key={p.id}><b>{names.get(p.profileId || 'p-1') || 'Learner'}</b> is waiting for plan approval: &ldquo;{getGuide(p.areaId).plans.find((x) => x.id === p.planId)?.title}&rdquo; for {p.title}. <span className="td-muted">Open ImpactLab as this learner to approve.</span></li>)}
              {toVerify.map((p) => <li key={p.id}><b>{names.get(p.profileId || 'p-1') || 'Learner'}</b> finished &ldquo;{p.title}&rdquo;. Results are learner-reported until you verify them.</li>)}
              {struggling.map((r) => <li key={r.profile.id}><b>{r.profile.name}</b> averages {r.accuracy}% on quizzes{r.weakTopics.length ? `; revisit: ${r.weakTopics.join(', ')}` : ''}.</li>)}
              {inactive.map((r) => <li key={r.profile.id}><b>{r.profile.name}</b> has not learned for over a week (last: {ago(r.lastActive).toLowerCase()}).</li>)}
            </ul>
          </section>
        )}

        <section className="td-card">
          <h2><BarChart3 size={18} /> Learners</h2>
          <div className="td-tablewrap">
            <table className="td-table">
              <thead>
                <tr><th>Learner</th><th>Level</th><th>Active days<br /><small>7 d / 30 d</small></th><th>Quizzes</th><th>Avg score</th><th>Topics</th><th>ImpactLab</th><th>Last active</th><th aria-label="Details" /></tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const done = r.projects.filter((p) => p.completedAt).length;
                  const isOpen = open === r.profile.id;
                  return (
                    <React.Fragment key={r.profile.id}>
                      <tr className={isOpen ? 'is-open' : ''} onClick={() => setOpen(isOpen ? null : r.profile.id)}>
                        <td><b>{r.profile.name}</b>{r.active && <small className="td-pill">on device now</small>}</td>
                        <td>{r.level} <small className="td-muted">({r.xp} XP)</small></td>
                        <td>{r.activeDays7} / {r.activeDays30}</td>
                        <td>{r.quizzes}{r.perfect > 0 && <small className="td-muted"> · {r.perfect} perfect</small>}</td>
                        <td>{r.accuracy != null ? <span className={r.accuracy < 60 ? 'td-low' : ''}>{r.accuracy}%</span> : <span className="td-muted">–</span>}</td>
                        <td>{r.topics}{r.mastered > 0 && <small className="td-muted"> · {r.mastered} strong</small>}</td>
                        <td>{done} done{r.projects.length - done > 0 && <small className="td-muted"> · {r.projects.length - done} active</small>}</td>
                        <td>{ago(r.lastActive)}</td>
                        <td><ChevronDown size={16} className={`td-chev ${isOpen ? 'is-open' : ''}`} /></td>
                      </tr>
                      {isOpen && (
                        <tr className="td-detail"><td colSpan={9}>
                          <div className="td-detail__grid">
                            <div>
                              <h3>Recently read</h3>
                              {r.recent.length ? <ul>{r.recent.map((h) => <li key={h.title + h.readAt}>{h.title} <span className="td-muted">· {ago(h.readAt)}</span></li>)}</ul> : <p className="td-muted">Nothing yet.</p>}
                              <p className="td-muted">{r.badges} badge{r.badges === 1 ? '' : 's'} earned.</p>
                            </div>
                            <div>
                              <h3>ImpactLab projects</h3>
                              {r.projects.length ? (
                                <ul>{r.projects.map((p) => (
                                  <li key={p.id}>
                                    <b>{p.title}</b> <span className="td-muted">· {getGuide(p.areaId).shortTitle} · {p.completedAt ? (p.verification ? 'verified' : 'complete') : `step ${stageIndex(p.stage) + 1}: ${STAGE_LABELS[p.stage]}`}</span>
                                  </li>
                                ))}</ul>
                              ) : <p className="td-muted">No projects yet.</p>}
                            </div>
                          </div>
                        </td></tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="td-note">Showing learners on this device. Add learners in ThinkBox under Profile → Learners on this device. Combining several devices needs the school database (MongoDB) to be set up.</p>
        </section>

        <section className="td-card">
          <h2><Sprout size={18} /> Sustainability action (SDG 12)</h2>
          {report.byArea.length === 0 ? (
            <p className="td-muted">No ImpactLab projects yet. Results appear here as learners complete projects.</p>
          ) : (
            <div className="td-sus">
              <div>
                <h3>Projects by problem area</h3>
                <ul className="td-areas">
                  {report.byArea.map((a) => (
                    <li key={a.areaId}><span>{a.title}</span><span className="td-areas__bar"><i style={{ width: `${(a.completed / Math.max(1, a.started)) * 100}%` }} /></span><b>{a.completed}/{a.started}</b></li>
                  ))}
                </ul>
                <p className="td-note">Bar = share of started projects that are complete.</p>
              </div>
              <div>
                <h3>Measured results</h3>
                {report.totals.length === 0 ? <p className="td-muted">Completed projects did not record before/after numbers yet.</p> : (
                  <ul className="td-totals">
                    {report.totals.map((t) => (
                      <li key={t.label + t.kind}>
                        <span>{t.label}</span>
                        <b>{t.value} {t.unit}</b>
                        <small className={`td-kind td-kind--${t.kind}`}>{t.kind === 'verified' ? <><CheckCircle2 size={12} /> Teacher-verified</> : t.kind === 'estimated' ? 'Estimated' : 'Learner-reported'}</small>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
