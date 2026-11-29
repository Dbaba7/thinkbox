'use client';

/**
 * Small dependency-free SVG charts for ThinkBox Insights.
 * Thin marks, recessive axes, one y-axis per chart, hover tooltips, and text
 * in text colours (series colour only on marks). Colours come from CSS roles
 * defined in insights.css (validated reference palette).
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Point } from './types';

export function useWidth<T extends HTMLElement>(fallback = 600) {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(240, Math.floor(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

export const fmt = {
  int: (n: number) => Math.round(n).toLocaleString('en-US'),
  compact: (n: number) => (Math.abs(n) >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M` : Math.abs(n) >= 1e3 ? `${Math.round(n / 1e3)}K` : `${Math.round(n)}`),
  one: (n: number) => (Math.round(n * 10) / 10).toString(),
  pct: (n: number) => `${Math.round(n)}%`,
};

function niceTicks(min: number, max: number, count = 4) {
  if (max === min) max = min + 1;
  const raw = (max - min) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) || raw;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
  return ticks;
}

// ─── Line chart (with crosshair tooltip) ─────────────────────────────────────

export interface LineSeries {
  name: string;
  color: string;
  points: Point[];
  dashed?: boolean;
}

export const LineChart: React.FC<{
  series: LineSeries[];
  height?: number;
  format?: (n: number) => string;
  zeroBased?: boolean;
  reference?: { y: number; label: string };
  ariaLabel: string;
}> = ({ series, height = 220, format = fmt.one, zeroBased = true, reference, ariaLabel }) => {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [hoverX, setHoverX] = useState<number | null>(null);
  const pad = { top: 14, right: 16, bottom: 26, left: 44 };
  const all = series.flatMap((s) => s.points);
  const xs = all.map((p) => p[0]);
  const ys = [...all.map((p) => p[1]), ...(reference ? [reference.y] : [])];
  const xMin = Math.min(...xs), xMax = Math.max(...xs);
  const yTicks = niceTicks(zeroBased ? 0 : Math.min(...ys), Math.max(...ys));
  const yMin = yTicks[0], yMax = yTicks[yTicks.length - 1];
  const iw = width - pad.left - pad.right, ih = height - pad.top - pad.bottom;
  const x = (v: number) => pad.left + (xMax === xMin ? iw / 2 : ((v - xMin) / (xMax - xMin)) * iw);
  const y = (v: number) => pad.top + ih - ((v - yMin) / (yMax - yMin)) * ih;
  const xTicks = niceTicks(xMin, xMax, Math.min(6, Math.max(2, Math.floor(iw / 80)))).filter((t) => t >= xMin && t <= xMax && Number.isInteger(t));
  const allX = useMemo(() => Array.from(new Set(xs)).sort((a, b) => a - b), [xs]);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    let best = allX[0];
    for (const v of allX) if (Math.abs(x(v) - px) < Math.abs(x(best) - px)) best = v;
    setHoverX(best);
  };

  const tipRows = hoverX == null ? [] : series.map((s) => ({ s, p: s.points.find((p) => p[0] === hoverX) })).filter((r) => r.p);
  const tipLeft = hoverX == null ? 0 : Math.min(width - 170, Math.max(0, x(hoverX) + 10));

  return (
    <div className="ins-chart" ref={ref}>
      {series.length > 1 && (
        <ul className="ins-legend">
          {series.map((s) => (
            <li key={s.name}><i style={{ background: s.color, opacity: s.dashed ? 0.6 : 1 }} className={s.dashed ? 'is-dashed' : ''} />{s.name}</li>
          ))}
          {reference && <li><i className="is-ref" />{reference.label}</li>}
        </ul>
      )}
      <svg width={width} height={height} role="img" aria-label={ariaLabel} onPointerMove={onMove} onPointerLeave={() => setHoverX(null)}>
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={pad.left} x2={width - pad.right} y1={y(t)} y2={y(t)} className="ins-grid" />
            <text x={pad.left - 8} y={y(t)} className="ins-tick" textAnchor="end" dominantBaseline="middle">{format(t)}</text>
          </g>
        ))}
        {xTicks.map((t) => (
          <text key={t} x={x(t)} y={height - 6} className="ins-tick" textAnchor="middle">{t}</text>
        ))}
        {reference && (
          <g>
            <line x1={pad.left} x2={width - pad.right} y1={y(reference.y)} y2={y(reference.y)} className="ins-refline" />
            {series.length === 1 && <text x={width - pad.right} y={y(reference.y) - 6} className="ins-tick" textAnchor="end">{reference.label}</text>}
          </g>
        )}
        {series.map((s) => (
          <g key={s.name}>
            <polyline
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray={s.dashed ? '5 5' : undefined}
              points={s.points.map((p) => `${x(p[0])},${y(p[1])}`).join(' ')}
            />
            {s.points.length <= 12 && s.points.map((p) => (
              <circle key={p[0]} cx={x(p[0])} cy={y(p[1])} r={hoverX === p[0] ? 5 : 3.5} fill={s.color} stroke="var(--ins-surface)" strokeWidth={2} />
            ))}
          </g>
        ))}
        {hoverX != null && <line x1={x(hoverX)} x2={x(hoverX)} y1={pad.top} y2={pad.top + ih} className="ins-crosshair" />}
      </svg>
      {hoverX != null && tipRows.length > 0 && (
        <div className="ins-tooltip" style={{ left: tipLeft, top: 8 + (series.length > 1 ? 28 : 0) }}>
          <strong>{hoverX}</strong>
          {tipRows.map(({ s, p }) => (
            <span key={s.name}><i style={{ background: s.color }} />{series.length > 1 ? `${s.name}: ` : ''}<b>{format(p![1])}</b></span>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── Scatter (retention model) ───────────────────────────────────────────────

export interface ScatterPoint {
  id: string;
  label: string;
  x: number;
  y: number;
  tone: 'below' | 'above' | 'neutral';
}

export const Scatter: React.FC<{
  points: ScatterPoint[];
  selected?: string | null;
  onSelect?: (id: string) => void;
  xLabel: string;
  yLabel: string;
  height?: number;
}> = ({ points, selected, onSelect, xLabel, yLabel, height = 320 }) => {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [hover, setHover] = useState<ScatterPoint | null>(null);
  const pad = { top: 12, right: 14, bottom: 40, left: 46 };
  const iw = width - pad.left - pad.right, ih = height - pad.top - pad.bottom;
  const ticks = [0, 25, 50, 75, 100];
  const x = (v: number) => pad.left + (v / 100) * iw;
  const y = (v: number) => pad.top + ih - (v / 100) * ih;
  const fill = (t: ScatterPoint['tone']) => (t === 'below' ? 'var(--ins-neg)' : t === 'above' ? 'var(--ins-pos)' : 'var(--ins-mid)');

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left, py = e.clientY - rect.top;
    let best: ScatterPoint | null = null, bd = 18 * 18;
    for (const p of points) {
      const d = (x(p.x) - px) ** 2 + (y(p.y) - py) ** 2;
      if (d < bd) { bd = d; best = p; }
    }
    setHover(best);
  };

  return (
    <div className="ins-chart" ref={ref}>
      <ul className="ins-legend">
        <li><i style={{ background: 'var(--ins-neg)' }} />10+ points below expected</li>
        <li><i style={{ background: 'var(--ins-mid)' }} />Close to expected</li>
        <li><i style={{ background: 'var(--ins-pos)' }} />10+ points above expected</li>
      </ul>
      <svg
        width={width}
        height={height}
        role="img"
        aria-label={`${yLabel} against ${xLabel}`}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
        onClick={() => hover && onSelect?.(hover.id)}
        style={{ cursor: hover ? 'pointer' : 'default' }}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.left} x2={width - pad.right} y1={y(t)} y2={y(t)} className="ins-grid" />
            <text x={pad.left - 8} y={y(t)} className="ins-tick" textAnchor="end" dominantBaseline="middle">{t}%</text>
            <text x={x(t)} y={pad.top + ih + 16} className="ins-tick" textAnchor="middle">{t}%</text>
          </g>
        ))}
        <line x1={x(0)} y1={y(0)} x2={x(100)} y2={y(100)} className="ins-refline" />
        <text x={x(96)} y={y(96) + 16} className="ins-tick" textAnchor="end">actual = expected</text>
        <text x={pad.left + iw / 2} y={height - 4} className="ins-axis-label" textAnchor="middle">{xLabel}</text>
        <text transform={`translate(12 ${pad.top + ih / 2}) rotate(-90)`} className="ins-axis-label" textAnchor="middle">{yLabel}</text>
        {points.map((p) => (
          <circle
            key={p.id}
            cx={x(p.x)}
            cy={y(p.y)}
            r={selected === p.id || hover?.id === p.id ? 7 : 4.5}
            fill={fill(p.tone)}
            stroke={selected === p.id ? 'var(--ins-ink)' : 'var(--ins-surface)'}
            strokeWidth={2}
          />
        ))}
      </svg>
      {hover && (
        <div className="ins-tooltip" style={{ left: Math.min(width - 190, Math.max(0, x(hover.x) + 12)), top: Math.max(0, y(hover.y) - 10) }}>
          <strong>{hover.label}</strong>
          <span>Expected <b>{fmt.one(hover.x)}%</b></span>
          <span>Actual <b>{fmt.one(hover.y)}%</b></span>
          <span>Gap <b>{hover.y - hover.x > 0 ? '+' : ''}{fmt.one(hover.y - hover.x)}</b> points</span>
        </div>
      )}
    </div>
  );
};

// ─── Stacked contribution bar (priority components) ──────────────────────────

export const ComponentBar: React.FC<{ parts: { key: string; label: string; value: number; color: string }[]; total: number }> = ({ parts, total }) => (
  <div className="ins-stack" role="img" aria-label={parts.map((p) => `${p.label} ${Math.round(p.value)}`).join(', ')}>
    {parts.filter((p) => p.value > 0.2).map((p) => (
      <span key={p.key} style={{ width: `${(p.value / 100) * 100}%`, background: p.color }} title={`${p.label}: ${fmt.one(p.value)} of ${fmt.one(total)}`} />
    ))}
  </div>
);
