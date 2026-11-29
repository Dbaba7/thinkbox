'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Search, X, AlertTriangle, Info, Target, TrendingDown, Users, BookOpen, GraduationCap, School, Table2 } from 'lucide-react';
import type { ComponentKey, CountryInsight, InsightsData } from './types';
import { ComponentBar, LineChart, Scatter, fmt, type ScatterPoint } from './charts';
import { listProjects } from '../system/impact/store';
import { buildImpactReport, type ImpactReport } from '../system/impact/report';

const COMPONENT_COLORS: Record<ComponentKey, string> = {
  learning: 'var(--ins-c1)',
  noEdu: 'var(--ins-c2)',
  transition: 'var(--ins-c3)',
  gender: 'var(--ins-c4)',
  scale: 'var(--ins-c5)',
};
const ORDER: ComponentKey[] = ['learning', 'noEdu', 'transition', 'gender', 'scale'];
const TIER_LABEL = { critical: 'Highest priority', high: 'High', medium: 'Medium', low: 'Lower' } as const;
const FEATURED = 'NGA';

type Tab = 'act' | 'retention' | 'trends' | 'method';

function contributions(data: InsightsData, c: CountryInsight) {
  if (!c.priority) return [];
  const comps = c.priority.components;
  const wsum = ORDER.filter((k) => comps[k] != null).reduce((s, k) => s + data.weights[k].weight, 0);
  return ORDER.map((k) => ({
    key: k,
    label: data.weights[k].label,
    value: comps[k] == null ? 0 : (data.weights[k].weight * (comps[k] as number) / wsum) * 100,
    missing: comps[k] == null,
    color: COMPONENT_COLORS[k],
  }));
}

export const InsightsApp: React.FC<{ data: InsightsData }> = ({ data }) => {
  const [tab, setTab] = useState<Tab>('act');
  const [query, setQuery] = useState('');
  const [tier, setTier] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [tableView, setTableView] = useState(false);
  const byCode = useMemo(() => new Map(data.countries.map((c) => [c.code, c])), [data]);
  const ranked = useMemo(() => data.countries.filter((c) => c.priority && !c.priority.partial), [data]);
  const featured = byCode.get(FEATURED);

  const filtered = ranked.filter((c) => (tier === 'all' || c.priority?.tier === tier) && (!query.trim() || c.name.toLowerCase().includes(query.trim().toLowerCase())));
  const searchOthers = query.trim() ? data.countries.filter((c) => (!c.priority || c.priority.partial) && c.name.toLowerCase().includes(query.trim().toLowerCase())) : [];
  const visible = showAll || query.trim() ? filtered : filtered.slice(0, 20);

  const world = data.global.outOfSchoolWorld[data.global.outOfSchoolWorld.length - 1];
  const noEdu1820 = data.global.noEduWorld[0];
  const noEduNow = data.global.noEduWorld[data.global.noEduWorld.length - 1];
  const laysHigh = data.global.laysGroups[0].series.at(-1)!;
  const laysLow = data.global.laysGroups[3].series.at(-1)!;

  const open = (code: string) => setSelected(code);
  const country = selected ? byCode.get(selected) : null;

  useEffect(() => {
    document.body.style.overflow = country ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [country]);

  return (
    <div className="ins">
      <header className="ins-top">
        <Link href="/system" className="ins-top__back"><ArrowLeft size={17} /> ThinkBox</Link>
        <span className="ins-top__brand">ThinkBox <b>Insights</b></span>
        <Link href="/teacher" className="ins-top__link">Teacher<span className="ins-hide-sm"> dashboard</span></Link>
      </header>

      <section className="ins-hero">
        <span className="ins-eyebrow">Decision support · SDG 4 &amp; SDG 12</span>
        <h1>Where will better learning and sustainability education do the most good?</h1>
        <p>We joined four global datasets on schooling, learning quality, enrolment and out-of-school children to rank where learning is being lost, predict secondary retention, and recommend where offline ThinkBox and ImpactLab fit best.</p>
        <div className="ins-tiles">
          <div className="ins-tile"><span>Children and youth out of school</span><b>{fmt.compact(world[1])}</b><small>Worldwide, {world[0]} · {Math.round((world[2] / world[1]) * 100)}% girls</small></div>
          <div className="ins-tile"><span>Learning lost in low-income countries</span><b>{fmt.one(laysHigh[1] - laysLow[1])} yrs</b><small>{fmt.one(laysLow[1])} vs {fmt.one(laysHigh[1])} learning-adjusted years, {laysLow[0]}</small></div>
          <div className="ins-tile"><span>Adults with no formal education</span><b>{fmt.pct(noEduNow[1])}</b><small>Down from {fmt.pct(noEduNow[1] === noEdu1820[1] ? 0 : noEdu1820[1])} in {noEdu1820[0]}: access grew, learning lags</small></div>
          <div className="ins-tile"><span>Retention model accuracy</span><b>R² {data.model.validation.r2}</b><small>±{data.model.validation.mae} points, tested on {data.model.countries} countries it had not seen</small></div>
        </div>
      </section>

      <nav className="ins-tabs" role="tablist">
        {([['act', 'Where to act', Target], ['retention', 'Retention model', TrendingDown], ['trends', 'Learning & gender', Users], ['method', 'Method & data', BookOpen]] as [Tab, string, typeof Target][]).map(([id, label, Icon]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'is-on' : ''} onClick={() => setTab(id)}><Icon size={16} />{label}</button>
        ))}
      </nav>

      {tab === 'act' && (
        <section className="ins-panel">
          {featured && (
            <button type="button" className="ins-featured" onClick={() => open(featured.code)}>
              <div>
                <span className="ins-eyebrow">ThinkBox pilot country</span>
                <h2>{featured.name}</h2>
                <p>
                  {featured.lays && <>Learning-adjusted years: <b>{fmt.one(featured.lays.value)}</b> (benchmark {fmt.one(data.benchmarkLays)}). </>}
                  {featured.noEdu && <>Adults with no schooling: <b>{fmt.pct(featured.noEdu.value)}</b>. </>}
                  {featured.priority?.partial && <span className="ins-warn"><AlertTriangle size={14} /> Partial score from {featured.priority.coverage} of 5 indicators: these datasets have no recent secondary enrolment or out-of-school count for Nigeria.</span>}
                </p>
              </div>
              <div className="ins-featured__score">
                <b>{featured.priority ? Math.round(featured.priority.score) : '–'}</b>
                <small>{featured.priority?.partial ? 'partial score' : 'priority score'}</small>
                <span>View <ArrowRight size={15} /></span>
              </div>
            </button>
          )}

          <div className="ins-head">
            <div>
              <h2>Priority Index</h2>
              <p>Higher score = more learning lost and more children at risk. Each bar shows what drives the score.</p>
            </div>
            <button type="button" className="ins-ghost" onClick={() => setTableView((v) => !v)} aria-pressed={tableView}><Table2 size={16} /> {tableView ? 'Bar view' : 'Table view'}</button>
          </div>

          <ul className="ins-legend ins-legend--wrap">
            {ORDER.map((k) => <li key={k}><i style={{ background: COMPONENT_COLORS[k] }} />{data.weights[k].label} <em>{Math.round(data.weights[k].weight * 100)}%</em></li>)}
          </ul>

          <div className="ins-filters">
            <label className="ins-search">
              <Search size={16} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a country" aria-label="Search a country" />
            </label>
            <div className="ins-seg" role="group" aria-label="Filter by priority">
              {(['all', 'critical', 'high', 'medium', 'low'] as const).map((t) => (
                <button key={t} type="button" className={tier === t ? 'is-on' : ''} onClick={() => setTier(t)} aria-pressed={tier === t}>{t === 'all' ? 'All' : TIER_LABEL[t]}</button>
              ))}
            </div>
          </div>

          {tableView ? (
            <div className="ins-tablewrap">
              <table className="ins-table">
                <thead><tr><th>#</th><th>Country</th><th>Score</th>{ORDER.map((k) => <th key={k}>{data.weights[k].label}</th>)}</tr></thead>
                <tbody>
                  {visible.map((c) => (
                    <tr key={c.code} onClick={() => open(c.code)}>
                      <td>{c.priority!.rank}</td><td>{c.name}</td><td><b>{fmt.one(c.priority!.score)}</b></td>
                      {contributions(data, c).map((p) => <td key={p.key}>{p.missing ? <span className="ins-muted">no data</span> : fmt.one(p.value)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <ol className="ins-rank">
              {visible.map((c) => (
                <li key={c.code}>
                  <button type="button" onClick={() => open(c.code)}>
                    <span className="ins-rank__n">{c.priority!.rank}</span>
                    <span className="ins-rank__name">{c.name}<small className={`ins-tier ins-tier--${c.priority!.tier}`}>{TIER_LABEL[c.priority!.tier!]}</small></span>
                    <span className="ins-rank__bar"><ComponentBar parts={contributions(data, c)} total={c.priority!.score} /></span>
                    <span className="ins-rank__score">{fmt.one(c.priority!.score)}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}
          {visible.length === 0 && searchOthers.length === 0 && <p className="ins-empty">No countries match.</p>}
          {searchOthers.length > 0 && (
            <div className="ins-others">
              <p className="ins-muted">Not ranked (fewer than 3 of 5 indicators in the data):</p>
              {searchOthers.map((c) => <button key={c.code} type="button" className="ins-chip" onClick={() => open(c.code)}>{c.name}</button>)}
            </div>
          )}
          {!showAll && !query.trim() && filtered.length > 20 && (
            <button type="button" className="ins-more" onClick={() => setShowAll(true)}>Show all {filtered.length} countries</button>
          )}

          <ClassroomProof />
        </section>
      )}

      {tab === 'retention' && <RetentionTab data={data} onOpen={open} selected={selected} />}
      {tab === 'trends' && <TrendsTab data={data} onOpen={open} />}
      {tab === 'method' && <MethodTab data={data} />}

      {country && <CountryPanel data={data} c={country} onClose={() => setSelected(null)} />}

      <footer className="ins-foot">
        Data: Our World in Data (World Bank, UNESCO UIS, Wittgenstein Centre, OECD). Built {data.generatedAt}. Projections are straight-line trends, not forecasts of policy impact.
      </footer>
    </div>
  );
};

// ─── Country panel ───────────────────────────────────────────────────────────

const Stat: React.FC<{ label: string; value: string; note?: string; missing?: boolean }> = ({ label, value, note, missing }) => (
  <div className={`ins-stat ${missing ? 'is-missing' : ''}`}><span>{label}</span><b>{value}</b>{note && <small>{note}</small>}</div>
);

const CountryPanel: React.FC<{ data: InsightsData; c: CountryInsight; onClose: () => void }> = ({ data, c, onClose }) => {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  const parts = contributions(data, c);
  const laysSeries = c.trends.lays;
  const proj = c.projection.lays2030;
  const oosProj = c.projection.outOfSchool2030;
  const missing = [
    !c.lays && 'learning-adjusted years',
    !c.transition && 'primary-to-secondary enrolment',
    !c.genderGap && 'secondary enrolment by sex',
    !c.outOfSchool && 'out-of-school children',
    !c.noEdu && 'adult schooling',
  ].filter(Boolean) as string[];

  return (
    <div className="ins-overlay" role="dialog" aria-modal="true" aria-label={c.name} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="ins-drawer">
        <header className="ins-drawer__head">
          <div>
            <h2>{c.name}</h2>
            {c.priority ? (
              <p>
                {c.priority.partial ? <span className="ins-tier ins-tier--partial">Partial data</span> : <span className={`ins-tier ins-tier--${c.priority.tier}`}>{TIER_LABEL[c.priority.tier!]}</span>}
                {' '}Score <b>{fmt.one(c.priority.score)}</b>{c.priority.rank ? <> · rank {c.priority.rank} of {data.countries.filter((x) => x.priority && !x.priority.partial).length}</> : null}
              </p>
            ) : <p className="ins-muted">Not scored: too few indicators in the data.</p>}
          </div>
          <button type="button" className="ins-icon" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </header>

        <div className="ins-drawer__body">
          {c.recommendations.length > 0 && (
            <section className="ins-recs">
              <h3><Target size={17} /> Recommended for {c.name}</h3>
              <ul>{c.recommendations.map((r) => <li key={r.text}><span className={`ins-area ins-area--${r.area}`}>{r.area === 'sdg12' ? 'SDG 12' : r.area}</span>{r.text}</li>)}</ul>
            </section>
          )}

          <div className="ins-stats">
            <Stat label="Learning-adjusted years" value={c.lays ? fmt.one(c.lays.value) : 'No data'} note={c.lays ? `${c.lays.year} · benchmark ${fmt.one(data.benchmarkLays)}` : undefined} missing={!c.lays} />
            <Stat label="Adults with no schooling" value={c.noEdu ? fmt.pct(c.noEdu.value) : 'No data'} note={c.noEdu ? `${c.noEdu.year}` : undefined} missing={!c.noEdu} />
            <Stat label="Primary → secondary enrolment" value={c.transition ? `${fmt.pct(c.transition.primary)} → ${fmt.pct(c.transition.secondary)}` : 'No data'} note={c.transition ? `${c.transition.year} · net enrolment` : undefined} missing={!c.transition} />
            <Stat label="Girls vs boys, secondary" value={c.secondary ? `${fmt.pct(c.secondary.female)} / ${fmt.pct(c.secondary.male)}` : 'No data'} note={c.secondary ? `${c.secondary.year}` : undefined} missing={!c.secondary} />
            <Stat label="Out of school" value={c.outOfSchool ? fmt.compact(c.outOfSchool.total) : 'No data'} note={c.outOfSchool ? `${c.outOfSchool.year} · ${fmt.pct(c.outOfSchool.femaleShare)} girls` : undefined} missing={!c.outOfSchool} />
            {c.retention && <Stat label="Secondary: actual vs expected" value={`${c.retention.gap > 0 ? '+' : ''}${fmt.one(c.retention.gap)} pts`} note={`Model expects ${fmt.one(c.retention.predicted)}%`} />}
          </div>

          {(missing.length > 0 || c.stale.length > 0) && (
            <p className="ins-warn"><AlertTriangle size={14} /> {missing.length > 0 && <>Missing in these datasets: {missing.join(', ')}. </>}{c.stale.length > 0 && <>Older data (before 2012/2015): {c.stale.join(', ')}.</>}</p>
          )}

          {c.priority && (
            <section className="ins-sec">
              <h3>What drives the score</h3>
              <ComponentBar parts={parts} total={c.priority.score} />
              <table className="ins-table ins-table--compact">
                <tbody>
                  {parts.map((p) => (
                    <tr key={p.key}><td><i className="ins-swatch" style={{ background: p.color }} />{p.label}</td><td>{p.missing ? <span className="ins-muted">no data</span> : <b>{fmt.one(p.value)}</b>}</td></tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {laysSeries.length >= 2 && (
            <section className="ins-sec">
              <h3>Learning-adjusted years of school</h3>
              <LineChart
                ariaLabel={`Learning-adjusted years for ${c.name}`}
                series={[
                  { name: 'Measured', color: 'var(--ins-c1)', points: laysSeries },
                  ...(proj ? [{ name: 'Straight-line trend to 2030', color: 'var(--ins-c1)', dashed: true, points: [laysSeries[laysSeries.length - 1], [2030, proj.value]] as [number, number][] }] : []),
                ]}
                reference={{ y: data.benchmarkLays, label: `High-income average ${fmt.one(data.benchmarkLays)}` }}
                height={200}
              />
              {proj && <p className="ins-note">At the {laysSeries[0][0]}–{laysSeries.at(-1)![0]} pace ({proj.perYear > 0 ? '+' : ''}{proj.perYear}/year), about {fmt.one(proj.value)} by 2030. Based on {proj.points} points: a trend line, not a promise.</p>}
            </section>
          )}

          {c.trends.outOfSchool.length >= 2 && (
            <section className="ins-sec">
              <h3>Children and youth out of school</h3>
              <LineChart
                ariaLabel={`Out-of-school children in ${c.name}`}
                format={fmt.compact}
                series={[
                  { name: 'Measured', color: 'var(--ins-c2)', points: c.trends.outOfSchool },
                  ...(oosProj ? [{ name: 'Straight-line trend to 2030', color: 'var(--ins-c2)', dashed: true, points: [c.trends.outOfSchool.at(-1)!, [2030, oosProj.value]] as [number, number][] }] : []),
                ]}
                height={200}
              />
              {oosProj && <p className="ins-note">Trend from the last {oosProj.points} years points to about {fmt.compact(oosProj.value)} in 2030 (fit R² {oosProj.r2}).</p>}
            </section>
          )}
        </div>
      </aside>
    </div>
  );
};

// ─── Retention tab ───────────────────────────────────────────────────────────

const RetentionTab: React.FC<{ data: InsightsData; onOpen: (code: string) => void; selected: string | null }> = ({ data, onOpen, selected }) => {
  const withModel = data.countries.filter((c) => c.retention);
  const points: ScatterPoint[] = withModel.map((c) => ({
    id: c.code,
    label: c.name,
    x: c.retention!.predicted,
    y: c.retention!.actual,
    tone: c.retention!.gap <= -10 ? 'below' : c.retention!.gap >= 10 ? 'above' : 'neutral',
  }));
  const below = [...withModel].sort((a, b) => a.retention!.gap - b.retention!.gap).slice(0, 10);
  const m = data.model;
  return (
    <section className="ins-panel">
      <div className="ins-head">
        <div>
          <h2>Who keeps learners after primary school?</h2>
          <p>The model predicts a country&apos;s secondary enrolment from its primary enrolment, learning quality and adult schooling. Countries well <b>below</b> the line lose more learners than similar countries: that is where transition support pays off most.</p>
        </div>
      </div>
      <div className="ins-modelstats">
        <div><b>{m.validation.r2}</b><span>R² ({m.validation.method.toLowerCase()})</span></div>
        <div><b>±{m.validation.mae}</b><span>average error, percentage points</span></div>
        <div><b>{m.countries}</b><span>countries with all inputs since 2010</span></div>
      </div>
      <div className="ins-grid2">
        <div className="ins-card">
          <Scatter points={points} selected={selected} onSelect={onOpen} xLabel="Expected secondary enrolment" yLabel="Actual secondary enrolment" />
        </div>
        <div className="ins-card">
          <h3>Furthest below expected</h3>
          <ol className="ins-list">
            {below.map((c) => (
              <li key={c.code}><button type="button" onClick={() => onOpen(c.code)}><span>{c.name}</span><b className="is-neg">{fmt.one(c.retention!.gap)} pts</b></button></li>
            ))}
          </ol>
          <h3>What the model learned</h3>
          <table className="ins-table ins-table--compact">
            <thead><tr><th>Input</th><th>Effect of +1 typical step</th></tr></thead>
            <tbody>
              {m.features.map((f) => <tr key={f.key}><td>{f.label}</td><td><b>{f.coef > 0 ? '+' : ''}{fmt.one(f.coef)}</b> pts</td></tr>)}
            </tbody>
          </table>
          <p className="ins-note">{m.note}</p>
        </div>
      </div>
    </section>
  );
};

// ─── Learning & gender tab ───────────────────────────────────────────────────

const TrendsTab: React.FC<{ data: InsightsData; onOpen: (code: string) => void }> = ({ data, onOpen }) => {
  const groupColors = ['var(--ins-c1)', 'var(--ins-c2)', 'var(--ins-c3)', 'var(--ins-c4)'];
  const gaps = data.countries.filter((c) => c.genderGap && c.genderGap.year >= 2010).sort((a, b) => b.genderGap!.secondary - a.genderGap!.secondary);
  const girlsBehind = gaps.filter((c) => c.genderGap!.secondary >= 1).slice(0, 12);
  const max = Math.max(...girlsBehind.map((c) => c.genderGap!.secondary), 1);
  const boysBehind = gaps.filter((c) => c.genderGap!.secondary <= -1).length;
  return (
    <section className="ins-panel">
      <div className="ins-grid2">
        <div className="ins-card">
          <h3>Access rose; learning did not keep up</h3>
          <p className="ins-muted">Share of adults with no formal education, %</p>
          <LineChart
            ariaLabel="Share of adults with no formal education, world and Sub-Saharan Africa"
            format={fmt.pct}
            series={[
              { name: 'World', color: 'var(--ins-c1)', points: data.global.noEduWorld },
              { name: 'Sub-Saharan Africa', color: 'var(--ins-c2)', points: data.global.noEduSsa },
            ]}
          />
        </div>
        <div className="ins-card">
          <h3>Learning-adjusted years by income group</h3>
          <p className="ins-muted">Years of school, adjusted for how much is learned</p>
          <LineChart
            ariaLabel="Learning-adjusted years of school by income group"
            zeroBased
            series={data.global.laysGroups.map((g, i) => ({ name: g.group.replace(' countries', ''), color: groupColors[i], points: g.series }))}
          />
        </div>
      </div>
      <div className="ins-card">
        <h3><GraduationCap size={18} /> Where girls fall behind in secondary school</h3>
        <p className="ins-muted">Boys&apos; minus girls&apos; net secondary enrolment, percentage points (latest since 2010). In {boysBehind} countries boys are the ones behind.</p>
        <ul className="ins-bars">
          {girlsBehind.map((c) => (
            <li key={c.code}>
              <button type="button" onClick={() => onOpen(c.code)}>
                <span className="ins-bars__name">{c.name}</span>
                <span className="ins-bars__track"><span style={{ width: `${(c.genderGap!.secondary / max) * 100}%` }} /></span>
                <span className="ins-bars__val">{fmt.one(c.genderGap!.secondary)} <small>({c.genderGap!.year})</small></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="ins-card">
        <h3><School size={18} /> Out-of-school children and youth</h3>
        <LineChart
          ariaLabel="Out-of-school children worldwide and in Sub-Saharan Africa"
          format={fmt.compact}
          series={[
            { name: 'World', color: 'var(--ins-c1)', points: data.global.outOfSchoolWorld.map(([y, t]) => [y, t]) },
            { name: 'Sub-Saharan Africa', color: 'var(--ins-c2)', points: data.global.outOfSchoolSsa },
          ]}
        />
      </div>
    </section>
  );
};

// ─── Method tab ──────────────────────────────────────────────────────────────

const MethodTab: React.FC<{ data: InsightsData }> = ({ data }) => (
  <section className="ins-panel ins-method">
    <div className="ins-card">
      <h3>How the Priority Index works</h3>
      <p>Each indicator is scaled 0 to 1 across all countries (highest need = 1), multiplied by its weight, and added up to a 0–100 score. If an indicator is missing, the remaining weights are re-balanced. Countries need at least 3 of the 5 indicators to be ranked; with 2, a partial score is shown but never ranked.</p>
      <table className="ins-table ins-table--compact">
        <thead><tr><th>Indicator</th><th>Weight</th><th>What it measures</th></tr></thead>
        <tbody>{ORDER.map((k) => <tr key={k}><td><i className="ins-swatch" style={{ background: COMPONENT_COLORS[k] }} />{data.weights[k].label}</td><td>{Math.round(data.weights[k].weight * 100)}%</td><td>{data.weights[k].help}</td></tr>)}</tbody>
      </table>
    </div>
    <div className="ins-card">
      <h3>Retention model</h3>
      <p>Linear regression of {data.model.target.toLowerCase()} on {data.model.features.map((f) => f.label.toLowerCase()).join(', ')}, using each country&apos;s latest year since 2010 ({data.model.countries} countries). Accuracy is measured by leave-one-out cross-validation: each country is predicted by a model that never saw it (R² {data.model.validation.r2}, average error {data.model.validation.mae} points). {data.model.note}</p>
      <h3>2030 projections</h3>
      <p>Straight lines through each country&apos;s own data (learning-adjusted years since 2010; out-of-school counts over the last 10 years). They show where current trends lead, not what will happen.</p>
    </div>
    <div className="ins-card">
      <h3>Data sources</h3>
      <ul>{data.sources.map((s) => <li key={s.file}><b>{s.title}</b>: {s.publisher}</li>)}</ul>
      <h3>Limitations</h3>
      <ul>
        <li>Gaps are shown as gaps. For example, these datasets have no out-of-school count and no secondary enrolment after 2009 for Nigeria.</li>
        <li>Enrolment is not attendance or completion, and national averages hide regional differences.</li>
        <li>The model shows associations between countries, not causes.</li>
        <li>Rebuild after updating the CSV files in <code>data/raw/</code> with <code>npm run insights:build</code>.</li>
      </ul>
    </div>
  </section>
);

// ─── Proof from classrooms (this device) ─────────────────────────────────────

const ClassroomProof: React.FC = () => {
  const [report, setReport] = useState<ImpactReport | null>(null);
  useEffect(() => {
    listProjects().then((p) => setReport(buildImpactReport(p))).catch(() => setReport(null));
  }, []);
  return (
    <div className="ins-card ins-proof">
      <div>
        <h3><Info size={17} /> From the classroom</h3>
        {report && report.completed > 0 ? (
          <p>On this device: <b>{report.completed}</b> ImpactLab project{report.completed === 1 ? '' : 's'} completed, <b>{report.verified}</b> teacher-verified.
            {report.totals.slice(0, 3).map((t) => <span key={t.label + t.kind}> · {t.label}: <b>{fmt.one(t.value)} {t.unit}</b> ({t.kind === 'estimated' ? 'estimate' : t.kind === 'verified' ? 'teacher-verified' : 'learner-reported'})</span>)}
          </p>
        ) : (
          <p>When learners finish ImpactLab projects, their measured results (waste diverted, water and energy saved) appear here and in the teacher dashboard, linking the global picture to local action.</p>
        )}
      </div>
      <Link href="/teacher" className="ins-ghost">Teacher dashboard <ArrowRight size={15} /></Link>
    </div>
  );
};
