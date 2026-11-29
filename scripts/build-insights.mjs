#!/usr/bin/env node
/**
 * ThinkBox Insights data pipeline.
 *
 *   npm run insights:build
 *
 * Reads the four hackathon datasets in data/raw/ (Our World in Data extracts of
 * World Bank / UNESCO / OECD data), cleans and joins them by country, and writes
 * content/insights/insights.json for the /insights dashboard. Everything heavy
 * happens here, once, so the dashboard loads instantly and works offline.
 *
 * Outputs per country:
 *  - latest values (with the year they come from) and short time series
 *  - a transparent Priority Index (0-100) built from five weighted components
 *  - straight-line 2030 projections (learning-adjusted years, out-of-school)
 *  - a retention model: predicted vs actual secondary enrolment
 *  - rule-based recommendations for where ThinkBox / ImpactLab fit
 *
 * Honesty rules: no value is invented. Missing data stays missing, old data is
 * flagged, and every weight and assumption is written into the JSON.
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const RAW = path.join(ROOT, 'data', 'raw');
const OUT = path.join(ROOT, 'content', 'insights', 'insights.json');

// ─── CSV ─────────────────────────────────────────────────────────────────────

function parseCsv(file) {
  const text = fs.readFileSync(path.join(RAW, file), 'utf8').replace(/^﻿/, '');
  const rows = [];
  let field = '';
  let row = [];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((v) => v !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [header, ...data] = rows;
  return data.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ''])));
}

const num = (v) => (v === '' || v == null ? null : Number.isFinite(Number(v)) ? Number(v) : null);
const round = (v, d = 1) => (v == null ? null : Math.round(v * 10 ** d) / 10 ** d);
const isCountry = (code) => /^[A-Z]{3}$/.test(code || '');

// ─── Load ────────────────────────────────────────────────────────────────────

const basic = parseCsv('basic_edu_share.csv');
const lays = parseCsv('learning_adjusted_years.csv');
const gender = parseCsv('gender_edu_gap.csv');
const oos = parseCsv('out_of_school_children.csv');

const COL = {
  noEdu: 'Share of population with no formal education, 1820-2020',
  lays: 'Learning-Adjusted Years of School',
  primF: 'Combined total net enrolment rate, primary, female',
  primM: 'Combined total net enrolment rate, primary, male',
  secF: 'Combined total net enrolment rate, secondary, female',
  secM: 'Combined total net enrolment rate, secondary, male',
  oosM: 'Out-of-school children, adolescents and youth of primary and secondary school age, male (number)',
  oosF: 'Out-of-school children, adolescents and youth of primary and secondary school age, female (number)',
};

const countries = new Map();
const country = (code, name) => {
  if (!countries.has(code)) countries.set(code, { code, name, noEdu: [], lays: [], prim: [], sec: [], oos: [] });
  return countries.get(code);
};

for (const r of basic) if (isCountry(r.Code) && num(r[COL.noEdu]) != null) country(r.Code, r.Entity).noEdu.push([+r.Year, num(r[COL.noEdu])]);
for (const r of lays) if (isCountry(r.Code) && num(r[COL.lays]) != null) country(r.Code, r.Entity).lays.push([+r.Year, num(r[COL.lays])]);
for (const r of gender) {
  if (!isCountry(r.Code) || +r.Year < 1990) continue;
  const c = country(r.Code, r.Entity);
  const pf = num(r[COL.primF]), pm = num(r[COL.primM]), sf = num(r[COL.secF]), sm = num(r[COL.secM]);
  if (pf != null && pm != null) c.prim.push([+r.Year, pf, pm]);
  if (sf != null && sm != null) c.sec.push([+r.Year, sf, sm]);
}
for (const r of oos) {
  if (!isCountry(r.Code) || +r.Year < 2000) continue;
  const m = num(r[COL.oosM]), f = num(r[COL.oosF]);
  if (m != null && f != null) country(r.Code, r.Entity).oos.push([+r.Year, m + f, f]);
}

for (const c of countries.values()) for (const k of ['noEdu', 'lays', 'prim', 'sec', 'oos']) c[k].sort((a, b) => a[0] - b[0]);

// Regional / global context
const series = (rows, entity, col) => rows.filter((r) => r.Entity === entity && num(r[col]) != null).map((r) => [+r.Year, round(num(r[col]), 2)]);
const oosWorld = oos.filter((r) => r.Entity === 'World').map((r) => [+r.Year, num(r[COL.oosM]) + num(r[COL.oosF]), num(r[COL.oosF])]);
const oosSsa = oos.filter((r) => r.Entity === 'Sub-Saharan Africa (WB)').map((r) => [+r.Year, num(r[COL.oosM]) + num(r[COL.oosF])]);
const benchmarkRow = lays.filter((r) => r.Entity === 'High-income countries').sort((a, b) => +b.Year - +a.Year)[0];
const BENCHMARK_LAYS = round(num(benchmarkRow[COL.lays]), 2);

// ─── Stats helpers ───────────────────────────────────────────────────────────

function linfit(points) {
  const n = points.length;
  if (n < 3) return null;
  const mx = points.reduce((s, p) => s + p[0], 0) / n;
  const my = points.reduce((s, p) => s + p[1], 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (const [x, y] of points) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; }
  if (sxx === 0) return null;
  const slope = sxy / sxx;
  return { slope, intercept: my - slope * mx, r2: syy === 0 ? 1 : (sxy * sxy) / (sxx * syy), n };
}

// Ordinary least squares via normal equations (small k).
function ols(X, y) {
  const k = X[0].length;
  const XtX = Array.from({ length: k }, () => Array(k).fill(0));
  const Xty = Array(k).fill(0);
  X.forEach((row, i) => { for (let a = 0; a < k; a++) { Xty[a] += row[a] * y[i]; for (let b = 0; b < k; b++) XtX[a][b] += row[a] * row[b]; } });
  // Gauss-Jordan
  const M = XtX.map((r, i) => [...r, Xty[i]]);
  for (let c = 0; c < k; c++) {
    let p = c;
    for (let r = c + 1; r < k; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    const d = M[c][c];
    if (Math.abs(d) < 1e-12) throw new Error('Singular matrix');
    for (let j = c; j <= k; j++) M[c][j] /= d;
    for (let r = 0; r < k; r++) if (r !== c) { const f = M[r][c]; for (let j = c; j <= k; j++) M[r][j] -= f * M[c][j]; }
  }
  return M.map((r) => r[k]);
}

const latest = (arr, minYear = 0) => { const f = arr.filter((p) => p[0] >= minYear); return f.length ? f[f.length - 1] : null; };

// ─── Per-country metrics ─────────────────────────────────────────────────────

const rows = [];
for (const c of countries.values()) {
  const noEdu = latest(c.noEdu);
  const laysL = latest(c.lays);
  const prim = latest(c.prim, 2000);
  const sec = latest(c.sec, 2000);
  const oosL = latest(c.oos, 2010);
  // Transition: latest year where primary and secondary both exist.
  const secYears = new Map(c.sec.map((p) => [p[0], p]));
  const pair = [...c.prim].reverse().find((p) => p[0] >= 2000 && secYears.has(p[0]));
  const pairSec = pair ? secYears.get(pair[0]) : null;

  const m = {
    code: c.code,
    name: c.name,
    noEdu: noEdu ? { value: noEdu[1], year: noEdu[0] } : null,
    lays: laysL ? { value: round(laysL[1], 2), year: laysL[0] } : null,
    primary: prim ? { female: round(prim[1]), male: round(prim[2]), year: prim[0] } : null,
    secondary: sec ? { female: round(sec[1]), male: round(sec[2]), year: sec[0] } : null,
    transition: pair ? { primary: round((pair[1] + pair[2]) / 2), secondary: round((pairSec[1] + pairSec[2]) / 2), drop: round((pair[1] + pair[2]) / 2 - (pairSec[1] + pairSec[2]) / 2), year: pair[0] } : null,
    genderGap: sec ? { secondary: round(sec[2] - sec[1]), year: sec[0] } : null,
    outOfSchool: oosL ? { total: oosL[1], female: oosL[2], femaleShare: round((oosL[2] / oosL[1]) * 100), year: oosL[0] } : null,
    learningShortfall: laysL ? round(Math.max(0, BENCHMARK_LAYS - laysL[1]), 2) : null,
    trends: {
      lays: c.lays.map(([y, v]) => [y, round(v, 2)]),
      noEdu: c.noEdu,
      outOfSchool: c.oos.filter((p) => p[0] >= 2000).map(([y, t]) => [y, t]),
      secondary: c.sec.filter((p) => p[0] >= 2000).map(([y, f, mm]) => [y, round(f), round(mm)]),
    },
  };

  // 2030 projections (straight line; flagged as projections in the UI)
  const fitL = linfit(c.lays.filter((p) => p[0] >= 2010));
  const fitO = linfit(c.oos.filter((p) => p[0] >= 2009));
  m.projection = {
    lays2030: fitL ? { value: round(Math.max(0, fitL.intercept + fitL.slope * 2030), 2), perYear: round(fitL.slope, 3), r2: round(fitL.r2, 2), points: fitL.n } : null,
    outOfSchool2030: fitO ? { value: Math.max(0, Math.round(fitO.intercept + fitO.slope * 2030)), perYear: Math.round(fitO.slope), r2: round(fitO.r2, 2), points: fitO.n } : null,
  };

  m.stale = [
    m.secondary && m.secondary.year < 2012 ? 'enrolment' : null,
    m.outOfSchool && m.outOfSchool.year < 2015 ? 'out-of-school' : null,
  ].filter(Boolean);
  rows.push(m);
}

// ─── Priority Index ──────────────────────────────────────────────────────────

const WEIGHTS = {
  learning: { weight: 0.3, label: 'Learning shortfall', help: 'Gap between learning-adjusted years of school and the high-income average' },
  noEdu: { weight: 0.2, label: 'Adults with no schooling', help: 'Share of the population with no formal education' },
  transition: { weight: 0.2, label: 'Primary-to-secondary drop', help: 'Net enrolment in primary minus net enrolment in secondary' },
  gender: { weight: 0.15, label: 'Girls behind in secondary', help: 'Boys’ minus girls’ net secondary enrolment (0 if girls are ahead)' },
  scale: { weight: 0.15, label: 'Children out of school', help: 'Number of out-of-school children and youth (log scale)' },
};

const raw = (m) => ({
  learning: m.learningShortfall,
  noEdu: m.noEdu?.value ?? null,
  transition: m.transition ? Math.max(0, m.transition.drop) : null,
  gender: m.genderGap ? Math.max(0, m.genderGap.secondary) : null,
  scale: m.outOfSchool ? Math.log10(m.outOfSchool.total + 1) : null,
});
const ranges = {};
for (const key of Object.keys(WEIGHTS)) {
  const vals = rows.map((m) => raw(m)[key]).filter((v) => v != null);
  ranges[key] = { min: Math.min(...vals), max: Math.max(...vals) };
}
for (const m of rows) {
  const r = raw(m);
  const parts = {};
  let wsum = 0;
  let score = 0;
  for (const [key, def] of Object.entries(WEIGHTS)) {
    if (r[key] == null) continue;
    const { min, max } = ranges[key];
    const norm = max === min ? 0 : (r[key] - min) / (max - min);
    parts[key] = round(norm, 3);
    wsum += def.weight;
    score += def.weight * norm;
  }
  const count = Object.keys(parts).length;
  // 3+ indicators: ranked. 2 indicators: a partial score, shown with a warning and never ranked.
  m.priority = count >= 2 ? { score: round((score / wsum) * 100), components: parts, coverage: count, partial: count < 3 } : null;
}

const ranked = rows.filter((m) => m.priority && !m.priority.partial).sort((a, b) => b.priority.score - a.priority.score);
ranked.forEach((m, i) => {
  m.priority.rank = i + 1;
  const q = i / ranked.length;
  m.priority.tier = q < 0.15 ? 'critical' : q < 0.35 ? 'high' : q < 0.6 ? 'medium' : 'low';
});

// ─── Retention model ─────────────────────────────────────────────────────────
// Predict secondary net enrolment from adult education, learning quality and
// primary enrolment. Countries far below their prediction are losing more
// learners between primary and secondary than similar countries do.

const FEATURES = [
  { key: 'lays', label: 'Learning-adjusted years', get: (m) => m.lays?.value },
  { key: 'noEdu', label: 'Adults with no schooling (%)', get: (m) => m.noEdu?.value },
  { key: 'primary', label: 'Primary net enrolment (%)', get: (m) => (m.transition ? m.transition.primary : null) },
];
const sample = rows.filter((m) => m.transition && m.transition.year >= 2010 && FEATURES.every((f) => f.get(m) != null));
const target = (m) => m.transition.secondary;
const stats = FEATURES.map((f) => {
  const v = sample.map(f.get);
  const mean = v.reduce((a, b) => a + b, 0) / v.length;
  const sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / v.length) || 1;
  return { mean, sd };
});
const design = (m) => [1, ...FEATURES.map((f, i) => (f.get(m) - stats[i].mean) / stats[i].sd)];
const beta = ols(sample.map(design), sample.map(target));
const predict = (m) => Math.min(100, Math.max(0, design(m).reduce((s, x, i) => s + x * beta[i], 0)));

// Leave-one-out cross-validation: every country is predicted by a model that never saw it.
let sse = 0, sae = 0, sst = 0;
const ybar = sample.reduce((s, m) => s + target(m), 0) / sample.length;
for (let i = 0; i < sample.length; i++) {
  const train = sample.filter((_, j) => j !== i);
  const b = ols(train.map(design), train.map(target));
  const p = design(sample[i]).reduce((s, x, k) => s + x * b[k], 0);
  const e = target(sample[i]) - p;
  sse += e * e; sae += Math.abs(e); sst += (target(sample[i]) - ybar) ** 2;
}
const model = {
  target: 'Secondary net enrolment (%), average of girls and boys',
  features: FEATURES.map((f, i) => ({ key: f.key, label: f.label, mean: round(stats[i].mean, 3), sd: round(stats[i].sd, 3), coef: round(beta[i + 1], 3) })),
  intercept: round(beta[0], 3),
  countries: sample.length,
  validation: { method: 'Leave-one-out cross-validation', r2: round(1 - sse / sst, 3), mae: round(sae / sample.length, 2) },
  note: 'A cross-country association model, not causal. Use it to spot countries retaining fewer secondary students than similar countries, then investigate why.',
};
for (const m of sample) {
  const p = predict(m);
  m.retention = { predicted: round(p), actual: m.transition.secondary, gap: round(m.transition.secondary - p) };
}

// ─── Recommendations ─────────────────────────────────────────────────────────

for (const m of rows) {
  const recs = [];
  if (m.learningShortfall != null && m.learningShortfall >= 4) recs.push({ area: 'learning', text: 'Foundational learning first: offline ThinkBox curriculum lessons with quizzes and mastery tracking, so school time turns into learning.' });
  if (m.transition && m.transition.drop >= 20) recs.push({ area: 'retention', text: 'Retention: ImpactLab real-world projects and secondary-level lessons to keep upper-primary learners engaged through the transition.' });
  if (m.retention && m.retention.gap <= -10) recs.push({ area: 'retention', text: `Secondary enrolment is ${Math.abs(m.retention.gap)} points below what similar countries achieve: a priority for transition support.` });
  if (m.genderGap && m.genderGap.secondary >= 5) recs.push({ area: 'gender', text: 'Girls fall behind in secondary: prioritise girls’ clubs and teacher-approved ImpactLab projects led by girls.' });
  if (m.outOfSchool && m.outOfSchool.total >= 1_000_000) recs.push({ area: 'access', text: 'Large out-of-school population: offline, device-shared ThinkBox for community learning centres, no data connection needed.' });
  if (m.noEdu && m.noEdu.value >= 20) recs.push({ area: 'community', text: 'Many adults never went to school: read-aloud lessons and family ImpactLab challenges carry sustainability learning home.' });
  if (m.priority && (m.priority.tier === 'critical' || m.priority.tier === 'high')) recs.push({ area: 'sdg12', text: 'High-impact SDG 12 target: deploy ImpactLab waste, water and energy modules with reusable digital materials instead of printed workbooks.' });
  m.recommendations = recs;
}

// ─── Write ───────────────────────────────────────────────────────────────────

const out = {
  generatedAt: new Date().toISOString().slice(0, 10),
  sources: [
    { file: 'basic_edu_share.csv', title: 'Share of population with no formal education', publisher: 'Our World in Data (van Zanden et al.; Wittgenstein Centre)' },
    { file: 'learning_adjusted_years.csv', title: 'Learning-Adjusted Years of School', publisher: 'Our World in Data (World Bank Human Capital Index)' },
    { file: 'gender_edu_gap.csv', title: 'Net enrolment rates by sex, primary and secondary', publisher: 'Our World in Data (World Bank / UNESCO UIS)' },
    { file: 'out_of_school_children.csv', title: 'Out-of-school children, adolescents and youth', publisher: 'Our World in Data (UNESCO Institute for Statistics)' },
  ],
  benchmarkLays: BENCHMARK_LAYS,
  weights: WEIGHTS,
  model,
  global: {
    noEduWorld: series(basic, 'World', COL.noEdu),
    noEduSsa: series(basic, 'Sub-Sahara Africa (OECD)', COL.noEdu),
    laysGroups: ['High-income countries', 'Upper-middle-income countries', 'Lower-middle-income countries', 'Low-income countries'].map((g) => ({ group: g, series: series(lays, g, COL.lays) })),
    outOfSchoolWorld: oosWorld,
    outOfSchoolSsa: oosSsa,
  },
  countries: rows.sort((a, b) => (a.priority?.rank ?? 999) - (b.priority?.rank ?? 999) || a.name.localeCompare(b.name)),
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out));
const kb = Math.round(fs.statSync(OUT).size / 1024);
console.log(`Wrote ${path.relative(ROOT, OUT)} (${kb} KB): ${rows.length} countries, ${ranked.length} ranked, model n=${sample.length}, LOOCV R²=${model.validation.r2}, MAE=${model.validation.mae}`);
console.log('Top 10:', ranked.slice(0, 10).map((m) => `${m.name} ${m.priority.score}`).join(', '));
const ng = rows.find((m) => m.code === 'NGA');
console.log('Nigeria:', JSON.stringify({ priority: ng.priority, lays: ng.lays, noEdu: ng.noEdu, transition: ng.transition, oos: ng.outOfSchool, retention: ng.retention }));
