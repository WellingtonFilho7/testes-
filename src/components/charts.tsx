/** Gráficos SVG leves, com tooltip ao passar o mouse/tocar e alternativa em tabela. */
import { useState, type ReactNode } from 'react';

interface Tip {
  x: number;
  y: number;
  content: ReactNode;
}

function Tooltip({ tip }: { tip: Tip | null }) {
  if (!tip) return null;
  return (
    <div className="viz-tooltip" style={{ left: tip.x, top: tip.y }} role="tooltip">
      {tip.content}
    </div>
  );
}

/* ---------------- barras verticais (série única) ---------------- */

export function BarChart({
  data,
  height = 180,
  reference,
  referenceLabel,
  format = (v) => String(v),
  ariaLabel,
}: {
  data: { label: string; value: number; tooltip?: ReactNode }[];
  height?: number;
  reference?: number;
  referenceLabel?: string;
  format?: (v: number) => string;
  ariaLabel: string;
}) {
  const [tip, setTip] = useState<Tip | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const width = 640;
  const pad = { l: 36, r: 8, t: 12, b: 24 };
  const max = Math.max(1, reference ?? 0, ...data.map((d) => d.value)) * 1.1;
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const slot = iw / data.length;
  const bw = Math.max(4, Math.min(28, slot - 6));
  const y = (v: number) => pad.t + ih - (v / max) * ih;
  const ticks = niceTicks(max);
  const labelEvery = Math.ceil(data.length / 10);

  return (
    <div className="viz" onMouseLeave={() => (setTip(null), setHover(null))}>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={ariaLabel} className="viz-svg">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={width - pad.r} y1={y(t)} y2={y(t)} className="viz-grid" />
            <text x={pad.l - 6} y={y(t) + 4} className="viz-axis" textAnchor="end">
              {format(t)}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = pad.l + i * slot + (slot - bw) / 2;
          const h = Math.max(0, ih - (y(d.value) - pad.t));
          return (
            <g key={i}>
              {h > 0 && <path d={roundedTop(x, y(d.value), bw, h, Math.min(4, bw / 2))} className={`viz-bar ${hover === i ? 'hover' : ''}`} />}
              {i % labelEvery === 0 && (
                <text x={x + bw / 2} y={height - 6} className="viz-axis" textAnchor="middle">
                  {d.label}
                </text>
              )}
              <rect
                x={pad.l + i * slot}
                y={pad.t}
                width={slot}
                height={ih}
                fill="transparent"
                onMouseMove={(e) => {
                  setHover(i);
                  const r = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                  setTip({ x: e.clientX - r.left, y: e.clientY - r.top, content: d.tooltip ?? `${d.label}: ${format(d.value)}` });
                }}
                onClick={(e) => {
                  setHover(i);
                  const r = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                  setTip({ x: e.clientX - r.left, y: e.clientY - r.top, content: d.tooltip ?? `${d.label}: ${format(d.value)}` });
                }}
              />
            </g>
          );
        })}
        <line x1={pad.l} x2={width - pad.r} y1={pad.t + ih} y2={pad.t + ih} className="viz-baseline" />
        {reference !== undefined && (
          <g>
            <line x1={pad.l} x2={width - pad.r} y1={y(reference)} y2={y(reference)} className="viz-ref" />
            <text x={width - pad.r} y={y(reference) - 4} className="viz-axis" textAnchor="end">
              {referenceLabel}
            </text>
          </g>
        )}
      </svg>
      <Tooltip tip={tip} />
    </div>
  );
}

function roundedTop(x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, h);
  return `M${x},${y + h} L${x},${y + rr} Q${x},${y} ${x + rr},${y} L${x + w - rr},${y} Q${x + w},${y} ${x + w},${y + rr} L${x + w},${y + h} Z`;
}

function niceTicks(max: number): number[] {
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  const s = max / step > 5 ? step * 2 : max / step > 2 ? step : step / 2;
  const out: number[] = [];
  for (let v = 0; v <= max; v += s) out.push(Math.round(v));
  return out;
}

/* ---------------- linha (série única) ---------------- */

export function LineChart({
  data,
  height = 160,
  min = 0,
  max = 100,
  format = (v) => `${v}%`,
  ariaLabel,
}: {
  data: { label: string; value: number }[];
  height?: number;
  min?: number;
  max?: number;
  format?: (v: number) => string;
  ariaLabel: string;
}) {
  const [tip, setTip] = useState<Tip | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const width = 640;
  const pad = { l: 40, r: 16, t: 12, b: 24 };
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const x = (i: number) => pad.l + (data.length === 1 ? iw / 2 : (i / (data.length - 1)) * iw);
  const y = (v: number) => pad.t + ih - ((v - min) / (max - min)) * ih;
  const ticks = [min, (min + max) / 2, max];
  return (
    <div className="viz" onMouseLeave={() => (setTip(null), setHover(null))}>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={ariaLabel} className="viz-svg">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={width - pad.r} y1={y(t)} y2={y(t)} className="viz-grid" />
            <text x={pad.l - 6} y={y(t) + 4} className="viz-axis" textAnchor="end">
              {format(t)}
            </text>
          </g>
        ))}
        <polyline points={data.map((d, i) => `${x(i)},${y(d.value)}`).join(' ')} className="viz-line" />
        {data.map((d, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(d.value)} r={hover === i ? 6 : 4} className="viz-dot" />
            <text x={x(i)} y={height - 6} className="viz-axis" textAnchor="middle">
              {d.label}
            </text>
            <rect
              x={x(i) - 16}
              y={pad.t}
              width={32}
              height={ih}
              fill="transparent"
              onMouseMove={(e) => {
                setHover(i);
                const r = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                setTip({ x: e.clientX - r.left, y: e.clientY - r.top, content: `${d.label}: ${format(d.value)}` });
              }}
            />
          </g>
        ))}
      </svg>
      <Tooltip tip={tip} />
    </div>
  );
}

/* ---------------- mapa de calor de atividade ---------------- */

export function Heatmap({
  days,
  ariaLabel,
}: {
  /** dias em ordem cronológica, começando num domingo */
  days: { date: string; value: number; label: string }[];
  ariaLabel: string;
}) {
  const [tip, setTip] = useState<Tip | null>(null);
  const cell = 14;
  const gap = 3;
  const weeks = Math.ceil(days.length / 7);
  const max = Math.max(1, ...days.map((d) => d.value));
  const bin = (v: number) => (v <= 0 ? 0 : Math.min(4, 1 + Math.floor((v / max) * 3.999)));
  const width = 24 + weeks * (cell + gap);
  const height = 7 * (cell + gap) + 4;
  const rows = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  return (
    <div className="viz heatmap-wrap" onMouseLeave={() => setTip(null)}>
      <svg width={width} height={height} role="img" aria-label={ariaLabel} className="viz-heatmap">
        {rows.map((r, i) =>
          i % 2 === 1 ? (
            <text key={i} x={0} y={i * (cell + gap) + cell - 2} className="viz-axis">
              {r}
            </text>
          ) : null,
        )}
        {days.map((d, i) => {
          const w = Math.floor(i / 7);
          const dow = i % 7;
          return (
            <rect
              key={d.date}
              x={24 + w * (cell + gap)}
              y={dow * (cell + gap)}
              width={cell}
              height={cell}
              rx={3}
              className={`hm hm-${bin(d.value)}`}
              onMouseMove={(e) => {
                const r = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                setTip({ x: e.clientX - r.left, y: e.clientY - r.top, content: d.label });
              }}
            />
          );
        })}
      </svg>
      <div className="hm-legend" aria-hidden>
        menos {[0, 1, 2, 3, 4].map((b) => <span key={b} className={`hm-swatch hm-${b}`} />)} mais
      </div>
      <Tooltip tip={tip} />
    </div>
  );
}

/* ---------------- barras horizontais (HTML) ---------------- */

export function HBars({ rows }: { rows: { label: ReactNode; value: number; display: string; note?: string }[] }) {
  return (
    <div className="hbars">
      {rows.map((r, i) => (
        <div className="hbar-row" key={i} title={r.note}>
          <div className="hbar-label">{r.label}</div>
          <div className="hbar-track">
            <div className="hbar-fill" style={{ width: `${Math.max(0, Math.min(1, r.value)) * 100}%` }} />
          </div>
          <div className="hbar-value">{r.display}</div>
        </div>
      ))}
    </div>
  );
}
