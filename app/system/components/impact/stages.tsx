'use client';

import React, { useMemo, useState } from 'react';
import {
  Sparkles, ShieldCheck, CheckCircle2, Circle, BookOpen, Send, Lightbulb, HardHat, Wrench, ListChecks, Ruler,
  Search, AlertTriangle, Library, Tags, PenLine, MessageCircle, Award, Clock, Hand, Check,
} from 'lucide-react';
import { IMPACT_GUIDES, getGuide } from '../../impact/knowledge';
import { buildImpactLines, describeProblemTitle, matchAreas } from '../../impact/logic';
import { aiAnalyze, aiAssess, aiCoach, type AIPhoto } from '../../impact/aiClient';
import { blobToBase64 } from '../../impact/images';
import { getPhoto } from '../../impact/store';
import type { AgeBand, ImpactAIMode, ImpactGuide, ImpactProject } from '../../impact/types';
import { QuizView } from '../QuizView';
import { ActionBar, Block, EvidenceLabel, More, PhotoPicker, PhotoThumb, ReadAloud, SortingGame, StageHead, SubSteps, TeacherDialog, VoiceButton } from './shared';
import { AreaIcon } from './icons';

export interface StageProps {
  project: ImpactProject;
  guide: ImpactGuide;
  /** Pass a function to build on the latest saved project (safe for quick repeated taps). */
  update: (patch: Partial<ImpactProject> | ((p: ImpactProject) => Partial<ImpactProject>)) => void;
  finish: (patch?: Partial<ImpactProject>) => void;
  ai: { available: boolean; mode: ImpactAIMode; teacherPin: boolean };
  onOpenTopic: (query: string) => void;
  onExit: () => void;
}

const appendText = (current: string, addition: string) => (current.trim() ? `${current.trim()} ${addition}` : addition);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

async function photosForAI(ids: string[], label: AIPhoto['label'], limit = 1): Promise<AIPhoto[]> {
  const out: AIPhoto[] = [];
  for (const id of ids.slice(0, limit)) {
    const photo = await getPhoto(id);
    if (photo) out.push({ label, mimeType: 'image/jpeg', data: await blobToBase64(photo.blob) });
  }
  return out;
}

const PhotoConsent: React.FC<{ checked: boolean; onChange: (v: boolean) => void }> = ({ checked, onChange }) => (
  <label className="tb-il-consent">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    <span>
      Also send my photo to Google&apos;s Gemini AI for this one answer (ThinkBox does not keep it). It shows <strong>no faces</strong>, and my teacher said yes.
    </span>
  </label>
);

const List: React.FC<{ items: string[]; ordered?: boolean }> = ({ items, ordered }) =>
  ordered ? <ol className="tb-il-list-ol">{items.map((x) => <li key={x}>{x}</li>)}</ol> : <ul className="tb-il-list-ul">{items.map((x) => <li key={x}>{x}</li>)}</ul>;

const AgeSwitch: React.FC<{ value: AgeBand; onChange: (b: AgeBand) => void }> = ({ value, onChange }) => (
  <div className="tb-il-seg tb-il-seg--sm" role="group" aria-label="Reading level">
    <button type="button" className={value === 'younger' ? 'is-on' : ''} aria-pressed={value === 'younger'} onClick={() => onChange('younger')}>Ages 6–9</button>
    <button type="button" className={value === 'older' ? 'is-on' : ''} aria-pressed={value === 'older'} onClick={() => onChange('older')}>10–14</button>
  </div>
);

// ─── 1. Identify ─────────────────────────────────────────────────────────────

export const IdentifyStage: React.FC<StageProps> = ({ project, update, finish, ai }) => {
  const [busy, setBusy] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [sendPhoto, setSendPhoto] = useState(false);
  const matches = useMemo(() => matchAreas(project.problem.text), [project.problem.text]);
  const suggested = matches[0]?.areaId;
  const selected = project.areaConfirmed ? project.areaId : project.analysis && project.analysis.area !== 'other' ? project.analysis.area : suggested || project.areaId;
  const hasInput = project.problem.text.trim().length >= 10 || project.problem.photoIds.length > 0;
  const photosAllowed = ai.mode === 'text-photos' && project.problem.photoIds.length > 0;
  const aiOn = ai.available && ai.mode !== 'off';

  const setProblem = (patch: Partial<ImpactProject['problem']>) => update((p) => ({ problem: { ...p.problem, ...patch } }));

  const runAI = async () => {
    setBusy(true);
    setAiError(null);
    try {
      const images = photosAllowed && sendPhoto ? await photosForAI(project.problem.photoIds, 'problem') : [];
      const analysis = await aiAnalyze({ ageBand: project.ageBand, problem: project.problem.text, place: project.problem.place, answers: {}, images });
      update({ analysis, ...(analysis.area !== 'other' ? { areaId: analysis.area, areaConfirmed: true } : {}) });
    } catch (e) {
      setAiError(e instanceof Error ? e.message : 'AI help is not available right now.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <StageHead title="What did you spot?" instruction="Take a photo of the problem, say what you see, then pick the kind of problem." />

      <Block title="Show it" icon={Search}>
        <PhotoPicker projectId={project.id} kind="problem" photoIds={project.problem.photoIds} onChange={(photoIds) => setProblem({ photoIds })} label="Problem photo" cameraTitle="Photo of the problem" />
      </Block>

      <Block title="Describe it" icon={PenLine}>
        <div className="tb-il-field">
          <textarea
            rows={3}
            value={project.problem.text}
            onChange={(e) => setProblem({ text: e.target.value.slice(0, 1200) })}
            placeholder={`For example: ${getGuide(selected).examples[0]}`}
            aria-label="Describe the problem"
          />
          <div className="tb-il-field__tools"><VoiceButton onText={(t) => setProblem({ text: appendText(project.problem.text, t).slice(0, 1200) })} /></div>
        </div>
        <label className="tb-il-field">
          <span>Where is it?</span>
          <input value={project.problem.place} onChange={(e) => setProblem({ place: e.target.value.slice(0, 120) })} placeholder="A general place, like the canteen" />
        </label>
      </Block>

      <Block title="What kind of problem is it?" icon={Tags}>
        <div className="tb-il-choices">
          {IMPACT_GUIDES.map((g) => (
            <button
              key={g.id}
              type="button"
              className={`tb-il-choice ${selected === g.id ? 'is-on' : ''}`}
              onClick={() => update({ areaId: g.id, areaConfirmed: true })}
              aria-pressed={selected === g.id}
            >
              <AreaIcon id={g.id} size="sm" />
              <span>{g.shortTitle}</span>
              {!project.areaConfirmed && suggested === g.id && <small>Suggested</small>}
            </button>
          ))}
        </div>

        {aiOn && hasInput && (
          <div className="tb-il-aihelp">
            {photosAllowed && <PhotoConsent checked={sendPhoto} onChange={setSendPhoto} />}
            <button type="button" className="tb-il-pillbtn tb-il-pillbtn--ai" onClick={runAI} disabled={busy}>
              <Sparkles size={15} /> {busy ? 'Thinking…' : 'Not sure? Ask the AI guide'}
            </button>
            {aiError && <p className="tb-il-error" role="alert">{aiError}</p>}
            {project.analysis && (
              <div className="tb-il-airesult">
                <EvidenceLabel kind="ai" />
                <p>{project.analysis.problemSummary}</p>
                {project.analysis.peopleVisible && <p className="tb-il-error"><AlertTriangle size={14} /> Your photo may show people. Please remove it and photograph the place instead.</p>}
              </div>
            )}
          </div>
        )}
      </Block>

      <ActionBar
        disabled={!hasInput}
        hint={hasInput ? `Next: investigate your ${getGuide(selected).shortTitle.toLowerCase()} problem` : 'Add a photo or write a sentence to continue'}
        label="Continue"
        onClick={() =>
          finish({ areaId: selected, areaConfirmed: true, title: describeProblemTitle(project.problem.text, `${getGuide(selected).shortTitle} project`) })
        }
      />
    </>
  );
};

// ─── 2. Investigate ──────────────────────────────────────────────────────────

export const InvestigateStage: React.FC<StageProps> = ({ project, guide, update, finish, ai }) => {
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const answered = guide.investigate.filter((q) => project.answers[q.id]?.trim()).length;
  const need = Math.max(0, 2 - answered);
  const aiOn = ai.available && ai.mode !== 'off';
  const younger = project.ageBand === 'younger';

  const setAnswer = (id: string, value: string) => update((p) => ({ answers: { ...p.answers, [id]: value.slice(0, 300) } }));

  const ask = async () => {
    const q = question.trim();
    if (!q) return;
    setBusy(true);
    setAiError(null);
    const turn = { role: 'learner' as const, text: q, at: Date.now() };
    const chat = [...project.chat, turn];
    update((p) => ({ chat: [...p.chat, turn] }));
    setQuestion('');
    try {
      const reply = await aiCoach({ areaId: project.areaId, ageBand: project.ageBand, problem: project.problem.text, place: project.problem.place, answers: project.answers, question: q, chat });
      update((p) => ({ chat: [...p.chat, { role: 'guide', text: reply, at: Date.now() }] }));
    } catch (e) {
      setAiError(e instanceof Error ? e.message : 'AI help is not available right now.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <StageHead
        title="Investigate"
        instruction="Look closely, count, and ask an adult. Answer at least 2 questions."
        aside={<span className="tb-il-counter"><b>{answered}</b>/{guide.investigate.length} answered</span>}
      />

      {project.analysis && (
        <Block tone="ai" title="The AI guide noticed" icon={Sparkles}>
          <p className="tb-il-p">{project.analysis.problemSummary}</p>
          {project.analysis.followUpQuestions.length > 0 && (
            <>
              <p className="tb-il-p tb-il-p--label">Try to find out:</p>
              <List items={project.analysis.followUpQuestions} />
            </>
          )}
        </Block>
      )}

      <div className="tb-il-qs">
        {guide.investigate.map((q, i) => {
          const value = project.answers[q.id] || '';
          return (
            <section key={q.id} className={`tb-il-q ${value ? 'is-done' : ''}`}>
              <p className="tb-il-q__text">
                <span className="tb-il-q__num">{value ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
                {q.question}
              </p>
              {q.options && (
                <div className="tb-il-options">
                  {q.options.map((opt) => (
                    <button key={opt} type="button" className={`tb-il-option ${value === opt ? 'is-on' : ''}`} onClick={() => setAnswer(q.id, opt)} aria-pressed={value === opt}>
                      {opt}
                    </button>
                  ))}
                </div>
              )}
              {!younger && (
                <input
                  className="tb-il-input"
                  value={q.options?.includes(value) ? '' : value}
                  onChange={(e) => setAnswer(q.id, e.target.value)}
                  placeholder="Or write your own answer"
                  aria-label={`Your own answer: ${q.question}`}
                />
              )}
              {value && <p className="tb-il-why"><Lightbulb size={14} /> {q.why}</p>}
            </section>
          );
        })}
      </div>

      <More title="Common causes and why it matters" icon={Search}>
        <div className="tb-il-cols">
          <div><p className="tb-il-p tb-il-p--label">Common causes</p><List items={guide.causes} /></div>
          <div><p className="tb-il-p tb-il-p--label">Why it matters</p><List items={guide.effects} /></div>
        </div>
      </More>

      {aiOn && (
        <More title="Ask the AI guide a question" icon={MessageCircle} defaultOpen={project.chat.length > 0}>
          <div className="tb-il-chat">
            {project.chat.length > 0 && (
              <div className="tb-il-chat__log" aria-live="polite">
                {project.chat.map((t) => <p key={t.at + t.role} className={`tb-il-chat__msg tb-il-chat__msg--${t.role}`}>{t.text}</p>)}
              </div>
            )}
            <form className="tb-il-chat__form" onSubmit={(e) => { e.preventDefault(); ask(); }}>
              <input value={question} onChange={(e) => setQuestion(e.target.value.slice(0, 400))} placeholder="e.g. Why does this problem matter?" aria-label="Your question" />
              <button type="submit" className="tb-il-btn tb-il-btn--primary" disabled={busy || !question.trim()} aria-label="Send question"><Send size={16} /></button>
            </form>
            {busy && <p className="tb-il-hint" role="status">The guide is thinking…</p>}
            {aiError && <p className="tb-il-error" role="alert">{aiError}</p>}
          </div>
        </More>
      )}

      <ActionBar
        disabled={need > 0}
        hint={need > 0 ? `Answer ${plural(need, 'more question')}` : 'Next: learn what causes it and how to fix it'}
        label="Continue"
        onClick={() => finish()}
      />
    </>
  );
};

// ─── 3. Learn (Read → Practise → Check) ──────────────────────────────────────

export const LearnStage: React.FC<StageProps> = ({ project, guide, update, finish, onOpenTopic }) => {
  const parts = [
    { id: 'read', label: 'Read' },
    ...(guide.sorting ? [{ id: 'practise', label: 'Practise' }] : []),
    { id: 'check', label: 'Quick check' },
  ];
  const [part, setPart] = useState(project.quizScore ? 'check' : 'read');
  const [visited, setVisited] = useState<Set<string>>(() => new Set(project.quizScore ? parts.map((p) => p.id) : ['read']));
  const index = parts.findIndex((p) => p.id === part);
  const go = (id: string) => {
    setPart(id);
    setVisited((v) => new Set(v).add(id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const sections = guide.learn[project.ageBand];
  const nextPart = parts[index + 1];

  return (
    <>
      <StageHead title={`Learn: ${guide.shortTitle}`} instruction="Read the big idea, practise, then do a short check." aside={<AgeSwitch value={project.ageBand} onChange={(ageBand) => update({ ageBand })} />} />
      <SubSteps
        steps={parts.map((p) => ({ ...p, done: p.id === 'check' ? Boolean(project.quizScore) : p.id === 'practise' ? Boolean(project.sortingScore) : visited.has(p.id) && p.id !== part }))}
        current={part}
        onSelect={go}
      />

      {part === 'read' && (
        <>
          <Block className="tb-il-keyidea" title={`Big idea: ${guide.keyIdea.name}`} icon={Lightbulb}>
            <List items={guide.keyIdea.points} />
          </Block>
          {sections.map((s) => (
            <article key={s.heading} className="tb-il-read">
              <h3>{s.heading}<ReadAloud text={`${s.heading}. ${s.body}`} /></h3>
              <p>{s.body}</p>
            </article>
          ))}
          <More title="Facts from trusted sources" icon={Library}>
            <ul className="tb-il-list-ul">
              {guide.facts.map((f) => <li key={f.text}>{f.text} <span className="tb-il-source">{guide.sources[f.sourceIndex]?.publisher}</span></li>)}
            </ul>
            <p className="tb-il-p tb-il-p--label">Sources</p>
            <ul className="tb-il-list-ul tb-il-sources">
              {guide.sources.map((s) => <li key={s.url}>{s.publisher}: <a href={s.url} target="_blank" rel="noreferrer noopener">{s.title}</a></li>)}
            </ul>
          </More>
          {guide.relatedTopics.length > 0 && (
            <More title="Linked school lessons" icon={BookOpen}>
              <div className="tb-il-options">
                {guide.relatedTopics.map((t) => <button key={t.query} type="button" className="tb-il-option" onClick={() => onOpenTopic(t.query)}>{t.label}</button>)}
              </div>
            </More>
          )}
        </>
      )}

      {part === 'practise' && guide.sorting && (
        <Block title={guide.sorting.title}>
          <p className="tb-il-p">{guide.sorting.instructions}</p>
          <SortingGame activity={guide.sorting} onDone={(correct, total) => update({ sortingScore: { correct, total } })} />
        </Block>
      )}

      {part === 'check' && (
        <Block title="Quick check">
          {project.quizScore ? (
            <div className="tb-il-done-row"><CheckCircle2 size={22} /> You got {project.quizScore.correct} of {project.quizScore.total} right.</div>
          ) : (
            <QuizView questions={guide.quiz} onComplete={(r) => update({ quizScore: { correct: r.score, total: r.total }, learnDone: true })} />
          )}
        </Block>
      )}

      {part !== 'check' || !project.quizScore ? (
        nextPart ? (
          <ActionBar hint={`Next: ${nextPart.label.toLowerCase()}`} label={nextPart.label} onClick={() => go(nextPart.id)} />
        ) : (
          <ActionBar disabled hint="Finish the quick check to continue" label="Continue" onClick={() => undefined} />
        )
      ) : (
        <ActionBar hint="Next: choose a plan to fix the problem" label="Continue" onClick={() => finish({ learnDone: true })} />
      )}
    </>
  );
};

// ─── Measurement inputs ──────────────────────────────────────────────────────

const MetricInputs: React.FC<{
  guide: ImpactGuide;
  metricIds: string[];
  values: Record<string, number>;
  onChange: (id: string, value: number | undefined) => void;
  before?: Record<string, number>;
}> = ({ guide, metricIds, values, onChange, before }) => (
  <div className="tb-il-metrics">
    {guide.metrics
      .filter((m) => metricIds.includes(m.id))
      .filter((m) => !before || Number.isFinite(before[m.id]))
      .map((m) => (
        <label key={m.id} className="tb-il-metric">
          <span className="tb-il-metric__label">{m.label}</span>
          <small>{m.howToMeasure}</small>
          <span className="tb-il-metric__row">
            {before && <span className="tb-il-metric__before">Before <b>{before[m.id]}</b></span>}
            <span className="tb-il-metric__input">
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={Number.isFinite(values[m.id]) ? values[m.id] : ''}
                onChange={(e) => {
                  const n = parseFloat(e.target.value);
                  onChange(m.id, Number.isFinite(n) && n >= 0 ? n : undefined);
                }}
                aria-label={m.label}
              />
              <em>{m.unit}</em>
            </span>
          </span>
        </label>
      ))}
  </div>
);

const setMetric = (record: Record<string, number>, id: string, value: number | undefined) => {
  const next = { ...record };
  if (value === undefined) delete next[id];
  else next[id] = value;
  return next;
};

// ─── 4. Plan (Choose → Get ready → Approval) ─────────────────────────────────

export const PlanStage: React.FC<StageProps> = ({ project, guide, update, finish, ai }) => {
  const [dialog, setDialog] = useState(false);
  const plan = guide.plans.find((p) => p.id === project.planId);
  const [part, setPart] = useState<'choose' | 'prepare' | 'approve'>(project.approval ? 'approve' : plan ? 'prepare' : 'choose');
  const measured = plan ? plan.metricIds.filter((id) => Number.isFinite(project.baseline[id])).length : 0;

  const go = (p: 'choose' | 'prepare' | 'approve') => {
    if (p !== 'choose' && !plan) return;
    setPart(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const choose = (planId: string) => {
    if (planId === project.planId) return;
    if (project.approval && !window.confirm('Changing your plan means your teacher must approve it again. Change it?')) return;
    update({ planId, approval: undefined, approvalRequestedAt: undefined, checklist: [] });
  };

  return (
    <>
      <StageHead title="Make a plan" instruction="Choose a plan your team can really do, get ready, then ask your teacher to approve it." />
      <SubSteps
        steps={[
          { id: 'choose', label: 'Choose', done: Boolean(plan) && part !== 'choose' },
          { id: 'prepare', label: 'Get ready', done: part === 'approve' },
          { id: 'approve', label: 'Approval', done: Boolean(project.approval) },
        ]}
        current={part}
        onSelect={(id) => go(id as typeof part)}
      />

      {part === 'choose' && (
        <div className="tb-il-plans">
          {guide.plans.map((p) => (
            <button key={p.id} type="button" className={`tb-il-plan ${project.planId === p.id ? 'is-on' : ''}`} onClick={() => choose(p.id)} aria-pressed={project.planId === p.id}>
              <span className="tb-il-plan__radio" aria-hidden="true">{project.planId === p.id && <Check size={14} strokeWidth={3} />}</span>
              <span className="tb-il-plan__body">
                <strong>{p.title}</strong>
                <span>{p.summary}</span>
                <span className="tb-il-plan__meta">
                  <span className={`tb-il-tag tb-il-tag--${p.difficulty}`}>{p.difficulty === 'easy' ? 'Easy' : 'Medium'}</span>
                  <span><Clock size={13} /> {p.time}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {part === 'prepare' && plan && (
        <>
          <Block title="Stay safe" icon={HardHat} tone="warn">
            <List items={plan.safety} />
            <More title="All safety rules">
              <List items={guide.safety} />
            </More>
          </Block>
          <div className="tb-il-cols">
            <Block title="You will need" icon={Wrench}><List items={plan.materials} /></Block>
            <Block title="Steps" icon={ListChecks}><List items={plan.steps} ordered /></Block>
          </div>
          <Block title="Measure before you start" icon={Ruler}>
            <p className="tb-il-p">Measuring first lets you prove what changed. You will measure again at the end.</p>
            <MetricInputs guide={guide} metricIds={plan.metricIds} values={project.baseline} onChange={(id, v) => update((p) => ({ baseline: setMetric(p.baseline, id, v) }))} />
          </Block>
          <More title="Want to change the plan? Add a note" icon={PenLine}>
            <textarea className="tb-il-textarea" rows={2} value={project.planNote || ''} onChange={(e) => update({ planNote: e.target.value.slice(0, 500) })} aria-label="Plan note" />
          </More>
        </>
      )}

      {part === 'approve' && plan && (
        <>
          <Block title={plan.title}>
            <p className="tb-il-p">{plan.summary}</p>
            <p className="tb-il-p tb-il-p--muted">{plan.steps.length} steps · {plan.time} · {measured > 0 ? `${plural(measured, 'measurement')} recorded` : 'No before measurement yet'}</p>
          </Block>
          {project.approval ? (
            <div className="tb-il-success" role="status">
              <ShieldCheck size={22} />
              <div><strong>Approved by {project.approval.name}</strong>{project.approval.note && <p>&ldquo;{project.approval.note}&rdquo;</p>}</div>
            </div>
          ) : (
            <div className="tb-il-handoff">
              <span className="tb-il-handoff__icon"><Hand size={24} /></span>
              <h3>Hand this device to your teacher</h3>
              <p>Real-world actions must be checked by a teacher before you start.</p>
              {ai.teacherPin ? (
                <button type="button" className="tb-il-btn tb-il-btn--dark" onClick={() => { update({ approvalRequestedAt: project.approvalRequestedAt || Date.now() }); setDialog(true); }}>
                  <ShieldCheck size={18} /> Teacher: approve plan
                </button>
              ) : (
                <p className="tb-il-error">Teacher approval is not set up on this server (IMPACT_TEACHER_PIN).</p>
              )}
            </div>
          )}
        </>
      )}

      {dialog && plan && (
        <TeacherDialog
          title="Approve this plan?"
          description={`"${plan.title}" for: ${project.title}. Check the steps and safety rules suit your learners and school.`}
          confirmLabel="Approve plan"
          askNote
          onClose={() => setDialog(false)}
          onConfirm={({ name, note }) => { setDialog(false); update({ approval: { status: 'approved', name, note: note || undefined, at: Date.now() } }); }}
        />
      )}

      {part === 'choose' && <ActionBar disabled={!plan} hint={plan ? `Next: get ready for "${plan.title}"` : 'Choose one plan'} label="Continue" onClick={() => go('prepare')} />}
      {part === 'prepare' && (
        <ActionBar hint={measured === 0 ? 'Tip: add a before measurement so you can prove your impact' : 'Next: teacher approval'} label="Continue" onClick={() => go('approve')} />
      )}
      {part === 'approve' && (
        <ActionBar
          disabled={!project.approval}
          hint={project.approval ? 'Approved. Time to take action!' : 'Waiting for teacher approval'}
          label="Start the action"
          onClick={() => finish()}
          secondary={!project.approval && ai.teacherPin ? (
            <button type="button" className="tb-il-btn tb-il-btn--dark tb-il-btn--big" onClick={() => { update({ approvalRequestedAt: project.approvalRequestedAt || Date.now() }); setDialog(true); }}>
              <ShieldCheck size={18} /> Teacher
            </button>
          ) : undefined}
        />
      )}
    </>
  );
};

// ─── 5. Act ──────────────────────────────────────────────────────────────────

export const ActStage: React.FC<StageProps> = ({ project, guide, update, finish }) => {
  const plan = guide.plans.find((p) => p.id === project.planId);
  if (!plan) return null;
  const checklist = plan.steps.map((_, i) => Boolean(project.checklist[i]));
  const done = checklist.filter(Boolean).length;
  const pct = Math.round((done / plan.steps.length) * 100);

  return (
    <>
      <StageHead title="Take action" instruction="Do it for real with your team and an adult nearby. Tick each step when it is done." aside={<span className="tb-il-counter"><b>{done}</b>/{plan.steps.length} steps</span>} />
      <div className="tb-il-bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>

      <ul className="tb-il-checklist">
        {plan.steps.map((step, i) => (
          <li key={step}>
            <button
              type="button"
              className={`tb-il-check ${checklist[i] ? 'is-on' : ''}`}
              onClick={() => update((p) => { const next = plan.steps.map((_, j) => Boolean(p.checklist[j])); next[i] = !next[i]; return { checklist: next }; })}
              aria-pressed={checklist[i]}
            >
              {checklist[i] ? <CheckCircle2 size={22} /> : <Circle size={22} />}
              <span>{step}</span>
            </button>
          </li>
        ))}
      </ul>

      <More title="Safety reminders" icon={HardHat}><List items={plan.safety} /></More>
      <More title="Action diary (optional)" icon={PenLine} defaultOpen={Boolean(project.actionNote)}>
        <textarea className="tb-il-textarea" rows={3} value={project.actionNote || ''} onChange={(e) => update({ actionNote: e.target.value.slice(0, 800) })} placeholder="e.g. Day 1: we made 3 posters." aria-label="Action diary" />
        <VoiceButton onText={(t) => update((p) => ({ actionNote: appendText(p.actionNote || '', t).slice(0, 800) }))} />
      </More>

      <ActionBar disabled={done === 0} hint={done === 0 ? 'Tick the steps you have finished' : done < plan.steps.length ? `${plural(plan.steps.length - done, 'step')} left. You can continue when you are ready.` : 'All steps done. Next: show your evidence'} label="Add evidence" onClick={() => finish()} />
    </>
  );
};

// ─── 6. Evidence ─────────────────────────────────────────────────────────────

export const EvidenceStage: React.FC<StageProps> = ({ project, guide, update, finish }) => {
  const plan = guide.plans.find((p) => p.id === project.planId);
  const hasEvidence = project.evidence.note.trim().length >= 10 || project.evidence.photoIds.length > 0;
  const setEvidence = (patch: Partial<ImpactProject['evidence']>) => update((p) => ({ evidence: { ...p.evidence, ...patch } }));
  const beforePhoto = project.problem.photoIds[0];
  const hasBaseline = plan && plan.metricIds.some((id) => Number.isFinite(project.baseline[id]));

  return (
    <>
      <StageHead title="Show your evidence" instruction={beforePhoto ? 'Take an after photo from the same spot as before, and measure again.' : 'Take an after photo, describe what changed, and measure again.'} />

      <Block title="After photo" icon={Search}>
        {beforePhoto && (
          <div className="tb-il-beforeref">
            <PhotoThumb id={beforePhoto} alt="Before photo" />
            <p>Your <strong>before</strong> photo. The camera can show it faintly so you can line up the same view.</p>
          </div>
        )}
        <PhotoPicker projectId={project.id} kind="evidence" photoIds={project.evidence.photoIds} onChange={(photoIds) => setEvidence({ photoIds })} label="After photo" cameraTitle="After photo" guidePhotoId={beforePhoto} />
      </Block>

      <Block title="What did you do, and what changed?" icon={PenLine}>
        <div className="tb-il-field">
          <textarea rows={3} value={project.evidence.note} onChange={(e) => setEvidence({ note: e.target.value.slice(0, 1000) })} placeholder="e.g. We set up 3 labelled bins. After a week there was much less litter." aria-label="What changed" />
          <div className="tb-il-field__tools"><VoiceButton onText={(t) => update((p) => ({ evidence: { ...p.evidence, note: appendText(p.evidence.note, t).slice(0, 1000) } }))} /></div>
        </div>
      </Block>

      {plan && hasBaseline && (
        <Block title="Measure again" icon={Ruler}>
          <MetricInputs guide={guide} metricIds={plan.metricIds} values={project.after} before={project.baseline} onChange={(id, v) => update((p) => ({ after: setMetric(p.after, id, v) }))} />
        </Block>
      )}

      <ActionBar disabled={!hasEvidence} hint={hasEvidence ? 'Next: see the difference you made' : 'Add a photo or a short description'} label="See my impact" onClick={() => finish({ evidence: { ...project.evidence, at: Date.now() } })} />
    </>
  );
};

// ─── 7. Impact ───────────────────────────────────────────────────────────────

export const ImpactStage: React.FC<StageProps> = ({ project, guide, update, finish, ai }) => {
  const [busy, setBusy] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [sendPhotos, setSendPhotos] = useState(false);
  const [dialog, setDialog] = useState(false);
  const plan = guide.plans.find((p) => p.id === project.planId);
  const lines = buildImpactLines(project);
  const hasPhotos = project.problem.photoIds.length > 0 && project.evidence.photoIds.length > 0;
  const aiOn = ai.available && ai.mode !== 'off';
  const photosAllowed = ai.mode === 'text-photos' && (project.problem.photoIds.length > 0 || project.evidence.photoIds.length > 0);

  const runAssess = async () => {
    setBusy(true);
    setAiError(null);
    try {
      const images = photosAllowed && sendPhotos ? [...(await photosForAI(project.problem.photoIds, 'before')), ...(await photosForAI(project.evidence.photoIds, 'after'))] : [];
      const assessment = await aiAssess({
        areaId: project.areaId,
        ageBand: project.ageBand,
        problem: project.problem.text,
        place: project.problem.place,
        answers: project.answers,
        planTitle: plan?.title || '',
        stepsDone: plan ? plan.steps.filter((_, i) => project.checklist[i]) : [],
        evidenceNote: [project.actionNote, project.evidence.note].filter(Boolean).join(' '),
        measurements: lines.map((l) => ({ label: l.metric.label, unit: l.metric.unit, before: l.before, after: l.after })),
        images,
      });
      update({ assessment });
    } catch (e) {
      setAiError(e instanceof Error ? e.message : 'AI help is not available right now.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <StageHead title="Your impact" instruction="Here is the difference you made. A teacher can verify it before you save it." />

      {hasPhotos && (
        <div className="tb-il-compare">
          <div><span className="tb-il-compare__tag">Before</span><PhotoThumb id={project.problem.photoIds[0]} alt="Before" large /></div>
          <div><span className="tb-il-compare__tag is-after">After</span><PhotoThumb id={project.evidence.photoIds[0]} alt="After" large /></div>
        </div>
      )}

      {lines.length === 0 ? (
        <Block><p className="tb-il-p">You did not record before-and-after numbers, so your photos and description tell your story. Next time, measure before you start.</p></Block>
      ) : (
        <div className="tb-il-results">
          {lines.map((l) => (
            <section key={l.metric.id} className={`tb-il-result ${l.improved ? 'is-up' : ''}`}>
              <div className="tb-il-result__head"><span>{l.metric.label}</span><EvidenceLabel kind={l.label} /></div>
              <div className="tb-il-result__nums">
                <span className="tb-il-result__from">{l.before}</span>
                <span className="tb-il-result__arrow" aria-hidden="true">→</span>
                <span className="tb-il-result__to">{l.after}</span>
                <span className="tb-il-result__unit">{l.metric.unit}</span>
                {l.percent !== null && <span className={`tb-il-result__pct ${l.improved ? 'is-good' : 'is-bad'}`}>{l.change > 0 ? '+' : ''}{l.percent}%</span>}
              </div>
              {!l.improved && <p className="tb-il-hint">No improvement yet. That is still a real result: what could you try next?</p>}
              {l.estimate && (
                <div className="tb-il-result__est">
                  <EvidenceLabel kind="estimated" />
                  <strong>{l.estimate.label}: about {l.estimate.value} {l.estimate.unit}</strong>
                  <small>{l.estimate.basis}</small>
                </div>
              )}
            </section>
          ))}
        </div>
      )}

      {aiOn && (
        <Block tone="ai" title="AI impact check" icon={Sparkles}>
          {photosAllowed && <PhotoConsent checked={sendPhotos} onChange={setSendPhotos} />}
          {project.assessment ? (
            <div className="tb-il-airesult">
              <div className="tb-il-airesult__meta"><EvidenceLabel kind="ai" /><small>Confidence: {project.assessment.confidence}</small></div>
              <p>{project.assessment.summary}</p>
              {project.assessment.improvements.length > 0 && <List items={project.assessment.improvements} />}
              {project.assessment.stillToDo.length > 0 && (<><p className="tb-il-p tb-il-p--label">Keep it going</p><List items={project.assessment.stillToDo} /></>)}
              <p className="tb-il-hint">{project.assessment.caveat}</p>
            </div>
          ) : (
            <p className="tb-il-p">Optional: the AI looks at your evidence and gives its opinion. It can be wrong.</p>
          )}
          <button type="button" className="tb-il-pillbtn tb-il-pillbtn--ai" onClick={runAssess} disabled={busy}>
            <Sparkles size={15} /> {busy ? 'Looking at your evidence…' : project.assessment ? 'Check again' : 'Ask the AI to review'}
          </button>
          {aiError && <p className="tb-il-error" role="alert">{aiError}</p>}
        </Block>
      )}

      {project.verification ? (
        <div className="tb-il-success" role="status">
          <ShieldCheck size={22} />
          <div><strong>Verified by {project.verification.name}</strong>{project.verification.note && <p>&ldquo;{project.verification.note}&rdquo;</p>}</div>
        </div>
      ) : (
        ai.teacherPin && (
          <div className="tb-il-verifyrow">
            <p>Teacher: check the evidence and confirm the numbers are right.</p>
            <button type="button" className="tb-il-btn tb-il-btn--ghost" onClick={() => setDialog(true)}><ShieldCheck size={17} /> Verify results</button>
          </div>
        )
      )}

      <More title="What do the labels mean?" icon={Tags}>
        <ul className="tb-il-legend">
          <li><EvidenceLabel kind="reported" /> Numbers you measured yourself.</li>
          <li><EvidenceLabel kind="estimated" /> Worked out from your numbers with a simple rule (shown). Not measured directly.</li>
          <li><EvidenceLabel kind="ai" /> The AI&apos;s opinion from your notes and photos. It can be wrong.</li>
          <li><EvidenceLabel kind="verified" /> A teacher checked your numbers.</li>
        </ul>
      </More>

      {dialog && (
        <TeacherDialog
          title="Verify these results?"
          description="Confirm you have seen the learner's evidence and that the before and after numbers are accurate."
          confirmLabel="Verify results"
          askNote
          notePlaceholder="e.g. I watched the litter count on Friday. Well done!"
          onClose={() => setDialog(false)}
          onConfirm={({ name, note }) => { setDialog(false); update({ verification: { name, note: note || undefined, at: Date.now() } }); }}
        />
      )}

      <ActionBar hint={project.verification ? 'Verified. Save it to your portfolio' : 'You can save now, or ask your teacher to verify first'} label="Save to portfolio" onClick={() => finish({ completedAt: project.completedAt || Date.now() })} />
    </>
  );
};

// ─── 8. Portfolio (completion) ───────────────────────────────────────────────

export const PortfolioStage: React.FC<StageProps & { onViewPortfolio: () => void }> = ({ project, guide, onExit, onViewPortfolio }) => {
  const totalXP = Object.values(project.xpAwarded).reduce((a, b) => a + (b || 0), 0);
  return (
    <div className="tb-il-finish">
      <div className="tb-il-finish__badge" aria-hidden="true"><Award size={40} strokeWidth={1.8} /></div>
      <h2>You made a real difference</h2>
      <p>This project is saved in your Impact Portfolio.</p>
      <span className="tb-il-xp">+{totalXP} XP</span>
      <ProjectSummary project={project} guide={guide} />
      <div className="tb-il-finish__actions">
        <button type="button" className="tb-il-btn tb-il-btn--primary tb-il-btn--big" onClick={onViewPortfolio}>View my portfolio</button>
        <button type="button" className="tb-il-btn tb-il-btn--ghost tb-il-btn--big" onClick={onExit}>Start another project</button>
      </div>
    </div>
  );
};

// ─── Portfolio summary card ──────────────────────────────────────────────────

export const ProjectSummary: React.FC<{ project: ImpactProject; guide: ImpactGuide }> = ({ project, guide }) => {
  const plan = guide.plans.find((p) => p.id === project.planId);
  const lines = buildImpactLines(project);
  return (
    <article className="tb-il-summary">
      <header>
        <AreaIcon id={guide.id} />
        <div>
          <h3>{project.title}</h3>
          <small>{guide.title}{project.completedAt ? ` · ${new Date(project.completedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}` : ''}</small>
        </div>
      </header>
      {(project.problem.photoIds[0] || project.evidence.photoIds[0]) && (
        <div className="tb-il-compare tb-il-compare--small">
          {project.problem.photoIds[0] && <div><span className="tb-il-compare__tag">Before</span><PhotoThumb id={project.problem.photoIds[0]} alt="Before" /></div>}
          {project.evidence.photoIds[0] && <div><span className="tb-il-compare__tag is-after">After</span><PhotoThumb id={project.evidence.photoIds[0]} alt="After" /></div>}
        </div>
      )}
      <dl>
        <dt>Problem</dt><dd>{project.problem.text || '(photo only)'}</dd>
        {plan && (<><dt>Solution</dt><dd>{plan.title}</dd></>)}
        {project.evidence.note && (<><dt>Evidence</dt><dd>{project.evidence.note}</dd></>)}
      </dl>
      {lines.length > 0 && (
        <ul className="tb-il-summary__impact">
          {lines.map((l) => (
            <li key={l.metric.id}>
              <span>{l.metric.label}: <b>{l.before} → {l.after}</b> {l.metric.unit}</span> <EvidenceLabel kind={l.label} />
              {l.estimate && <div><small>{l.estimate.label}: about {l.estimate.value} {l.estimate.unit}</small> <EvidenceLabel kind="estimated" /></div>}
            </li>
          ))}
        </ul>
      )}
      <footer>
        {project.approval && <span><Hand size={14} /> Plan approved by {project.approval.name}</span>}
        {project.verification ? <span className="is-good"><ShieldCheck size={14} /> Verified by {project.verification.name}</span> : <span><Clock size={14} /> Not yet verified</span>}
      </footer>
    </article>
  );
};
