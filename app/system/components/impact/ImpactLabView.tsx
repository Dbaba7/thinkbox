'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Trash2, Settings2, BarChart3, Globe, Printer, ShieldCheck, Camera, Search, Hammer, TrendingUp, WifiOff, Plus } from 'lucide-react';
import { IMPACT_GUIDES, getGuide } from '../../impact/knowledge';
import { STAGE_XP, furthest, stageIndex } from '../../impact/logic';
import { cacheStats, computeStats, deleteProject, getAIMode, getSavedAgeBand, listProjects, newId, saveProject, setAIMode, setSavedAgeBand } from '../../impact/store';
import { getCapabilities } from '../../impact/aiClient';
import { STAGES, STAGE_LABELS, type AgeBand, type ImpactAIMode, type ImpactAreaId, type ImpactProject, type ImpactStats, type Stage } from '../../impact/types';
import { ActStage, EvidenceStage, IdentifyStage, ImpactStage, InvestigateStage, LearnStage, PlanStage, PortfolioStage, ProjectSummary, type StageProps } from './stages';
import { TeacherDialog } from './shared';
import { AreaIcon } from './icons';
import { getActiveProfileId } from '../../profiles';
import '../../impact.css';

interface ImpactLabViewProps {
  onBack: () => void;
  onOpenTopic: (query: string) => void;
  onEarnXP: (amount: number) => void;
  onStatsChange: (stats: ImpactStats) => void;
}

type Tab = 'start' | 'projects' | 'portfolio';
const ACTIVE_KEY = 'tb-impact-active';

const JOURNEY = [
  { icon: Camera, title: 'Spot', text: 'Photograph a real problem' },
  { icon: Search, title: 'Understand', text: 'Investigate and learn' },
  { icon: Hammer, title: 'Act', text: 'Plan it, get approval, do it' },
  { icon: TrendingUp, title: 'Prove', text: 'Show the difference' },
];

function createProject(areaId: ImpactAreaId | null, ageBand: AgeBand): ImpactProject {
  const now = Date.now();
  return {
    id: newId(),
    createdAt: now,
    updatedAt: now,
    title: areaId ? `${getGuide(areaId).shortTitle} project` : 'My new project',
    profileId: getActiveProfileId(),
    areaId: areaId || 'waste-sorting',
    areaConfirmed: Boolean(areaId),
    ageBand,
    stage: 'identify',
    reached: 'identify',
    problem: { text: '', place: '', photoIds: [] },
    answers: {},
    chat: [],
    learnDone: false,
    baseline: {},
    checklist: [],
    evidence: { photoIds: [], note: '' },
    after: {},
    xpAwarded: {},
  };
}

export const ImpactLabView: React.FC<ImpactLabViewProps> = ({ onBack, onOpenTopic, onEarnXP, onStatsChange }) => {
  const [projects, setProjects] = useState<ImpactProject[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('start');
  const [ageBand, setAgeBand] = useState<AgeBand>('older');
  const [aiMode, setAiModeState] = useState<ImpactAIMode>('text');
  const [caps, setCaps] = useState({ impactAI: false, impactTeacherPin: false });
  const [online, setOnline] = useState(true);
  const [teacherGate, setTeacherGate] = useState(false);
  const [teacherPanel, setTeacherPanel] = useState(false);
  const saveTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const latest = useRef<Record<string, ImpactProject>>({});

  useEffect(() => {
    let active = true;
    // Device settings live in browser storage, available only after hydration.
    /* eslint-disable react-hooks/set-state-in-effect */
    setAgeBand(getSavedAgeBand());
    setAiModeState(getAIMode());
    setOnline(navigator.onLine);
    /* eslint-enable react-hooks/set-state-in-effect */
    getCapabilities().then((c) => active && setCaps(c));
    listProjects()
      .then((all) => {
        if (!active) return;
        // Shared devices: only this learner's projects (older projects belong to the first learner).
        const me = getActiveProfileId();
        const list = all.filter((p) => (p.profileId || 'p-1') === me);
        setProjects(list);
        list.forEach((p) => { latest.current[p.id] = p; });
        const resume = sessionStorage.getItem(ACTIVE_KEY);
        if (resume && list.some((p) => p.id === resume)) setActiveId(resume);
      })
      .catch((e) => active && setStorageError(e instanceof Error ? e.message : 'Could not open saved projects.'))
      .finally(() => active && setLoaded(true));
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    document.body.classList.add('tb-il-active');
    const timers = saveTimers.current;
    const pending = latest.current;
    return () => {
      active = false;
      document.body.classList.remove('tb-il-active');
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
      Object.entries(timers).forEach(([id, t]) => {
        clearTimeout(t);
        if (pending[id]) saveProject(pending[id]).catch(() => undefined);
      });
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const stats = computeStats(projects);
    cacheStats(stats);
    onStatsChange(stats);
  }, [loaded, projects, onStatsChange]);

  useEffect(() => {
    // Wait for the saved list, otherwise the project to resume is forgotten before it loads.
    if (!loaded) return;
    try {
      if (activeId) sessionStorage.setItem(ACTIVE_KEY, activeId);
      else sessionStorage.removeItem(ACTIVE_KEY);
    } catch { /* ignore */ }
  }, [loaded, activeId]);

  const persist = useCallback((project: ImpactProject, immediate = false) => {
    latest.current[project.id] = project;
    clearTimeout(saveTimers.current[project.id]);
    const write = () => {
      delete saveTimers.current[project.id];
      saveProject(project).catch((e) => setStorageError(e instanceof Error ? e.message : 'Could not save your project.'));
    };
    if (immediate) write();
    else saveTimers.current[project.id] = setTimeout(write, 400);
  }, []);

  const mutate = useCallback(
    (id: string, fn: (p: ImpactProject) => ImpactProject, immediate = false) => {
      setProjects((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          const next = { ...fn(p), updatedAt: Date.now() };
          persist(next, immediate);
          return next;
        })
      );
    },
    [persist]
  );

  const active = projects.find((p) => p.id === activeId) || null;

  const startProject = (areaId: ImpactAreaId | null) => {
    const project = createProject(areaId, ageBand);
    setProjects((prev) => [project, ...prev]);
    persist(project, true);
    setActiveId(project.id);
    window.scrollTo({ top: 0 });
  };

  const openProject = (id: string) => {
    setActiveId(id);
    window.scrollTo({ top: 0 });
  };

  const removeProject = async (project: ImpactProject) => {
    if (!window.confirm(`Delete "${project.title}" and its photos from this device? This cannot be undone.`)) return;
    clearTimeout(saveTimers.current[project.id]);
    delete saveTimers.current[project.id];
    delete latest.current[project.id];
    await deleteProject(project.id).catch(() => undefined);
    setProjects((prev) => prev.filter((p) => p.id !== project.id));
    if (activeId === project.id) setActiveId(null);
  };

  const chooseAge = (band: AgeBand) => {
    setAgeBand(band);
    setSavedAgeBand(band);
  };

  const completed = useMemo(() => projects.filter((p) => p.completedAt), [projects]);
  const inProgress = useMemo(() => projects.filter((p) => !p.completedAt), [projects]);
  const aiAvailable = caps.impactAI && online;

  // ─── Active project ────────────────────────────────────────────────────────
  if (active) {
    const guide = getGuide(active.areaId);
    const update: StageProps['update'] = (patch) =>
      mutate(active.id, (p) => ({ ...p, ...(typeof patch === 'function' ? patch(p) : patch) }));
    const finish = (patch: Partial<ImpactProject> = {}) => {
      const current = active.stage;
      const reward = STAGE_XP[current] && !active.xpAwarded[current] ? STAGE_XP[current]! : 0;
      const nextStage: Stage = STAGES[Math.min(STAGES.length - 1, stageIndex(current) + 1)];
      mutate(
        active.id,
        (p) => ({
          ...p,
          ...patch,
          stage: nextStage,
          reached: furthest(p.reached, nextStage),
          xpAwarded: reward ? { ...p.xpAwarded, [current]: reward } : p.xpAwarded,
        }),
        true
      );
      if (reward) onEarnXP(reward);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const goTo = (stage: Stage) => {
      if (stageIndex(stage) > stageIndex(active.reached)) return;
      mutate(active.id, (p) => ({ ...p, stage }), true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const props: StageProps = {
      project: active,
      guide,
      update,
      finish,
      ai: { available: aiAvailable, mode: aiMode, teacherPin: caps.impactTeacherPin },
      onOpenTopic,
      onExit: () => { setActiveId(null); setTab('start'); },
    };
    const idx = stageIndex(active.stage);
    const showDraft = guide.reviewStatus === 'draft' && process.env.NEXT_PUBLIC_SHOW_DRAFT_LESSON_NOTICE !== 'false';

    return (
      <div className="tb-il" style={{ ['--accent' as string]: guide.accent }}>
        <div className="tb-il-projhead">
          <button type="button" className="tb-il-back" onClick={() => { setActiveId(null); setTab(active.completedAt ? 'portfolio' : 'projects'); }} aria-label="Back to ImpactLab">
            <ArrowLeft size={20} />
          </button>
          <AreaIcon id={guide.id} size="sm" />
          <div className="tb-il-projhead__text">
            <strong>{active.title}</strong>
            <small>{active.stage === 'portfolio' ? 'Complete' : `Step ${idx + 1} of ${STAGES.length - 1} · ${STAGE_LABELS[active.stage]}`}</small>
          </div>
        </div>

        <nav className="tb-il-progress" aria-label="Project steps">
          {STAGES.slice(0, -1).map((stage, i) => {
            const reachable = stageIndex(stage) <= stageIndex(active.reached);
            const state = stage === active.stage ? 'now' : i < idx || (reachable && stageIndex(stage) < stageIndex(active.reached)) ? 'done' : 'todo';
            return (
              <button
                key={stage}
                type="button"
                className={`tb-il-progress__seg is-${state}`}
                onClick={() => goTo(stage)}
                disabled={!reachable}
                aria-current={stage === active.stage ? 'step' : undefined}
                aria-label={`Step ${i + 1}: ${STAGE_LABELS[stage]}${reachable ? '' : ' (locked)'}`}
                title={STAGE_LABELS[stage]}
              />
            );
          })}
        </nav>

        {showDraft && <p className="tb-il-draft">Draft guide: awaiting teacher review.</p>}

        <main className="tb-il-stage" key={active.stage}>
          {active.stage === 'identify' && <IdentifyStage {...props} />}
          {active.stage === 'investigate' && <InvestigateStage {...props} />}
          {active.stage === 'learn' && <LearnStage {...props} />}
          {active.stage === 'plan' && <PlanStage {...props} />}
          {active.stage === 'act' && <ActStage {...props} />}
          {active.stage === 'evidence' && <EvidenceStage {...props} />}
          {active.stage === 'impact' && <ImpactStage {...props} />}
          {active.stage === 'portfolio' && <PortfolioStage {...props} onViewPortfolio={() => { setActiveId(null); setTab('portfolio'); }} />}
        </main>
      </div>
    );
  }

  // ─── Hub ───────────────────────────────────────────────────────────────────
  const stats = computeStats(projects);
  const resume = inProgress[0];
  const aiStatus = !online ? 'Offline: everything works except AI help' : caps.impactAI && aiMode !== 'off' ? 'AI help is on' : 'Guide mode (AI off)';

  return (
    <div className="tb-il">
      <div className="tb-il-topbar">
        <button type="button" className="tb-il-textbtn" onClick={onBack}><ArrowLeft size={18} /> Explore</button>
        <div className="tb-il-seg" role="group" aria-label="Choose your age">
          <button type="button" className={ageBand === 'younger' ? 'is-on' : ''} aria-pressed={ageBand === 'younger'} onClick={() => chooseAge('younger')}>Ages 6–9</button>
          <button type="button" className={ageBand === 'older' ? 'is-on' : ''} aria-pressed={ageBand === 'older'} onClick={() => chooseAge('older')}>Ages 10–14</button>
        </div>
      </div>

      <header className="tb-il-hero">
        <div className="tb-il-hero__copy">
          <span className="tb-il-eyebrow">ThinkBox ImpactLab</span>
          <h1>Solve a real problem around you.</h1>
          <p>Find something that needs fixing at school or at home, learn about it, take action, and prove the difference you made.</p>
          <div className="tb-il-hero__actions">
            <button type="button" className="tb-il-btn tb-il-btn--primary tb-il-btn--big" onClick={() => startProject(null)}>
              <Plus size={18} /> Start a project
            </button>
            <span className={`tb-il-status ${!online ? 'is-off' : ''}`}>{!online && <WifiOff size={14} />}<i aria-hidden="true" />{aiStatus}</span>
          </div>
        </div>
        <ol className="tb-il-journey" aria-label="How it works">
          {JOURNEY.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <span className="tb-il-journey__icon"><Icon size={18} /></span>
              <span><strong>{i + 1}. {title}</strong><small>{text}</small></span>
            </li>
          ))}
        </ol>
      </header>

      {resume && (
        <button type="button" className="tb-il-resume" onClick={() => openProject(resume.id)}>
          <AreaIcon id={resume.areaId} />
          <span className="tb-il-resume__text">
            <small>Continue where you left off</small>
            <strong>{resume.title}</strong>
            <span className="tb-il-mini"><span style={{ width: `${(stageIndex(resume.stage) / (STAGES.length - 1)) * 100}%` }} /></span>
          </span>
          <span className="tb-il-resume__go">Step {stageIndex(resume.stage) + 1}: {STAGE_LABELS[resume.stage]} <ArrowRight size={16} /></span>
        </button>
      )}

      <div className="tb-il-tabs" role="tablist">
        {([['start', 'Problem areas'], ['projects', `In progress${inProgress.length ? ` · ${inProgress.length}` : ''}`], ['portfolio', `Portfolio${completed.length ? ` · ${completed.length}` : ''}`]] as [Tab, string][]).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'is-on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {storageError && <p className="tb-il-error" role="alert">{storageError}</p>}

      {tab === 'start' && (
        <div className="tb-il-areas">
          {IMPACT_GUIDES.map((g) => (
            <button key={g.id} type="button" className="tb-il-area" style={{ ['--accent' as string]: g.accent }} onClick={() => startProject(g.id)}>
              <AreaIcon id={g.id} size="lg" />
              <strong>{g.title}</strong>
              <span>{g.tagline}</span>
              <em>Start <ArrowRight size={15} /></em>
            </button>
          ))}
        </div>
      )}

      {tab === 'projects' && (
        <div className="tb-il-rows">
          {!loaded && <p className="tb-il-hint">Loading…</p>}
          {loaded && inProgress.length === 0 && (
            <div className="tb-il-empty">
              <p>No projects in progress.</p>
              <button type="button" className="tb-il-btn tb-il-btn--primary" onClick={() => startProject(null)}><Plus size={17} /> Start a project</button>
            </div>
          )}
          {inProgress.map((p) => {
            const waiting = p.stage === 'plan' && p.planId && !p.approval;
            return (
              <div key={p.id} className="tb-il-row">
                <button type="button" className="tb-il-row__open" onClick={() => openProject(p.id)}>
                  <AreaIcon id={p.areaId} />
                  <span className="tb-il-row__text">
                    <strong>{p.title}</strong>
                    <small>Step {stageIndex(p.stage) + 1} of 7 · {STAGE_LABELS[p.stage]}{waiting ? ' · waiting for teacher' : ''}</small>
                    <span className="tb-il-mini"><span style={{ width: `${(stageIndex(p.stage) / (STAGES.length - 1)) * 100}%` }} /></span>
                  </span>
                  <ArrowRight size={18} className="tb-il-row__chev" />
                </button>
                <button type="button" className="tb-il-icon-btn" onClick={() => removeProject(p)} aria-label={`Delete ${p.title}`}><Trash2 size={17} /></button>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'portfolio' && (
        <section className="tb-il-portfolio">
          <div className="tb-il-stats">
            <div><b>{stats.completed}</b><span>Completed</span></div>
            <div><b>{stats.verified}</b><span>Teacher-verified</span></div>
            <div><b>{stats.areas}</b><span>Problem areas</span></div>
          </div>
          {completed.length === 0 ? (
            <div className="tb-il-empty"><p>Finished projects appear here, with before and after photos and results.</p></div>
          ) : (
            <>
              <div className="tb-il-portfolio__bar tb-print-hide">
                <button
                  type="button"
                  className="tb-il-textbtn"
                  onClick={() => {
                    document.body.classList.add('tb-il-printing');
                    window.print();
                    setTimeout(() => document.body.classList.remove('tb-il-printing'), 500);
                  }}
                >
                  <Printer size={16} /> Print or save as PDF
                </button>
              </div>
              <div className="tb-il-portfolio__grid">
                {completed.map((p) => (
                  <div key={p.id} className="tb-il-portfolio__item">
                    <ProjectSummary project={p} guide={getGuide(p.areaId)} />
                    <button type="button" className="tb-il-textbtn tb-print-hide" onClick={() => openProject(p.id)}>Open project <ArrowRight size={15} /></button>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      <div className="tb-il-teacher-entry tb-print-hide">
        <button type="button" className="tb-il-textbtn" onClick={() => setTeacherGate(true)}><Settings2 size={16} /> Teacher settings</button>
        <a href="/teacher" className="tb-il-textbtn"><BarChart3 size={16} /> Teacher dashboard</a>
        <a href="/insights" className="tb-il-textbtn"><Globe size={16} /> Global insights</a>
      </div>

      {teacherGate && (
        <TeacherDialog
          title="Teacher settings"
          description="Choose whether ImpactLab may use online AI help on this device."
          confirmLabel="Open settings"
          askName={false}
          onClose={() => setTeacherGate(false)}
          onConfirm={() => { setTeacherGate(false); setTeacherPanel(true); }}
        />
      )}

      {teacherPanel && (
        <div className="tb-il-modal" role="dialog" aria-modal="true" aria-labelledby="tb-il-settings-title">
          <div className="tb-il-modal__card">
            <span className="tb-il-modal__icon" aria-hidden="true"><ShieldCheck size={20} /></span>
            <h2 id="tb-il-settings-title">AI help on this device</h2>
            {!caps.impactAI && <p className="tb-il-hint">No AI service is set up on the server, so ImpactLab runs in guide mode either way.</p>}
            {([
              ['off', 'Off', 'Learners use the ThinkBox guides only. Nothing leaves this device.'],
              ['text', 'Words only (default)', 'Typed descriptions and questions go to the AI service (Google Gemini). Photos stay on this device.'],
              ['text-photos', 'Words and photos', 'Learners may also send a photo for analysis after confirming it shows no faces. Only allow this with parental or school consent.'],
            ] as [ImpactAIMode, string, string][]).map(([mode, label, desc]) => (
              <label key={mode} className={`tb-il-radio ${aiMode === mode ? 'is-on' : ''}`}>
                <input type="radio" name="ai-mode" checked={aiMode === mode} onChange={() => { setAIMode(mode); setAiModeState(mode); }} />
                <span><strong>{label}</strong><small>{desc}</small></span>
              </label>
            ))}
            <p className="tb-il-hint">Projects waiting for plan approval on this device: {projects.filter((p) => p.planId && !p.approval && !p.completedAt).length}</p>
            <button type="button" className="tb-il-btn tb-il-btn--primary tb-il-btn--block" onClick={() => setTeacherPanel(false)}>Done</button>
          </div>
        </div>
      )}
    </div>
  );
};
