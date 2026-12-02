'use client';

// WorldMap (12.9): a dotted world map with a highlighted dot per country, e.g. where tenants are.
// No geo library: the land is a precomputed grid (world-data.ts, generated once by
// scripts/world-dots.mjs from Natural Earth, public domain), drawn as one path of zero-length
// round-capped segments, which look like circles and cost one DOM node instead of ~5,000.
// Strict-CSP safe: SVG attributes and classes only, no style attributes. The map never mirrors
// in RTL (geography has no reading direction); text inside it follows the page.
import * as React from 'react';
import { cn } from '../../utils/cn.js';
import { useIsomorphicLayoutEffect } from '../../hooks/useIsomorphicLayoutEffect.js';
import { useIntlLocale, useNexubMessages } from '../NexubProvider/NexubProvider.js';
import { CELL, CENTROIDS, COLS, LAND, ROWS, RUN_ALPHABET } from './world-data.js';

export interface WorldMapPoint {
  /** ISO 3166-1 alpha-2 code, e.g. "SG". Unknown codes are skipped (with a warning in development). */
  country: string;
  /** Sets the dot's size (square-root scale) and is shown in the tooltip unless `label` is given. */
  value: number;
  /** Shown in the tooltip and the hidden table in place of the formatted value, e.g. "42 tenants". */
  label?: string;
}

export interface WorldMapProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onSelect' | 'title' | 'children'> {
  points: WorldMapPoint[];
  /** Called with a point's `country` (as given) on click, Enter or Space. Makes each point a button. */
  onSelect?: (country: string) => void;
  /** The map's accessible name and the hidden table's caption. @default "World map" (messages.worldMap) */
  ariaLabel?: string;
  /** Formats `value` when a point has no `label`. @default Intl.NumberFormat in the provider's locale */
  formatValue?: (value: number) => string;
}

const W = COLS * CELL;
const H = ROWS * CELL;
/** Point radius range, in viewBox units (the map is 720 wide; land dots are 4 apart). */
const MIN_R = 3;
const MAX_R = 10;

let landPath: string | undefined;
/** The land grid as one path: a zero-length segment per dot, relative moves along each row. */
function land(): string {
  if (landPath) return landPath;
  let d = '';
  let i = 0;
  let isLand = false;
  let row = -1;
  let lastX = 0;
  for (const ch of LAND) {
    const n = RUN_ALPHABET.indexOf(ch);
    if (isLand) {
      for (let k = i; k < i + n; k++) {
        const r = Math.floor(k / COLS);
        const x = (k % COLS) * CELL + CELL / 2;
        d += r === row ? `m${x - lastX} 0h0` : `M${x} ${r * CELL + CELL / 2}h0`;
        row = r;
        lastX = x;
      }
    }
    i += n;
    isLand = !isLand;
  }
  return (landPath = d);
}

let centres: Map<string, readonly [number, number]> | undefined;
function centroids() {
  if (!centres) {
    centres = new Map();
    for (const m of CENTROIDS.matchAll(/([A-Z]{2})(\d+) (\d+)/g)) centres.set(m[1]!, [Number(m[2]), Number(m[3])]);
  }
  return centres;
}

/** Square-root scale: area tracks value. Zero and negative values get the minimum. */
const radius = (value: number, max: number) =>
  Math.round((MIN_R + (MAX_R - MIN_R) * Math.sqrt(max > 0 ? Math.max(0, value) / max : 0)) * 100) / 100;

const flag = (code: string) => String.fromCodePoint(...[...code].map((c) => c.charCodeAt(0) - 65 + 0x1f1e6));

const dev = typeof process !== 'undefined' && process.env.NODE_ENV !== 'production';

export const WorldMap = React.forwardRef<HTMLElement, WorldMapProps>(function WorldMap(
  { points, onSelect, ariaLabel, formatValue, className, ...props },
  ref,
) {
  const t = useNexubMessages();
  const locale = useIntlLocale();
  const name = ariaLabel ?? t.worldMap;
  const [active, setActive] = React.useState<string | null>(null);
  const svgRef = React.useRef<SVGSVGElement>(null);
  const textRef = React.useRef<SVGTextElement>(null);
  // Measured tooltip text width (px) and viewBox units per screen pixel.
  const [fit, setFit] = React.useState<{ w: number; k: number } | null>(null);

  const fmt = React.useMemo(() => {
    if (formatValue) return formatValue;
    const nf = new Intl.NumberFormat(locale);
    return (v: number) => nf.format(v);
  }, [formatValue, locale]);
  const nameOf = React.useMemo(() => {
    let names: Intl.DisplayNames | undefined;
    try {
      names = new Intl.DisplayNames(locale ? [locale] : undefined, { type: 'region' });
    } catch {
      names = undefined;
    }
    return (code: string) => {
      try {
        return names?.of(code) ?? code;
      } catch {
        return code;
      }
    };
  }, [locale]);

  const { shown, skipped } = React.useMemo(() => {
    const at = centroids();
    const seen = new Set<string>();
    const kept: (WorldMapPoint & { code: string; x: number; y: number })[] = [];
    const skipped: string[] = [];
    for (const p of points) {
      const code = String(p.country).toUpperCase();
      const xy = at.get(code);
      if (!xy || !Number.isFinite(p.value) || seen.has(code)) {
        skipped.push(String(p.country));
        continue;
      }
      seen.add(code);
      kept.push({ ...p, code, x: xy[0], y: xy[1] });
    }
    const max = Math.max(0, ...kept.map((p) => p.value));
    // Largest first: small dots draw on top, and Tab and the table go from the biggest down.
    const shown = kept.map((p) => ({ ...p, r: radius(p.value, max) })).sort((a, b) => b.value - a.value);
    return { shown, skipped: skipped.join(', ') };
  }, [points]);

  React.useEffect(() => {
    if (dev && skipped)
      console.warn(`WorldMap: skipped ${skipped}: not an ISO 3166-1 alpha-2 code on the map, a repeated country or a value that is not a number.`);
  }, [skipped]);

  const tip = active ? shown.find((p) => p.code === active) : undefined;
  const say = (p: WorldMapPoint) => p.label ?? fmt(p.value);
  const tipText = tip ? `${flag(tip.code)} ${nameOf(tip.code)} · ${say(tip)}` : '';

  useIsomorphicLayoutEffect(() => {
    if (!tipText) return;
    const text = textRef.current;
    const width = svgRef.current?.getBoundingClientRect().width ?? 0;
    const w = typeof text?.getComputedTextLength === 'function' ? text.getComputedTextLength() : 0;
    const next = { w: w > 0 ? w : tipText.length * 7, k: width > 0 ? W / width : 1 };
    setFit((prev) => (prev && prev.w === next.w && prev.k === next.k ? prev : next));
  }, [tipText]);

  let tooltip: React.ReactNode = null;
  if (tip) {
    // Sized in screen pixels (scale k), kept inside the map, above the dot or below it near the top.
    const { w, k } = fit ?? { w: tipText.length * 7, k: 1 };
    const [pad, h, gap] = [8, 24, 6];
    const half = (w / 2 + pad) * k;
    const above = tip.y - tip.r - (h + gap) * k >= 0;
    const tx = Math.min(W - half, Math.max(half, tip.x));
    const ty = above ? tip.y - tip.r : tip.y + tip.r;
    const top = above ? -gap - h : gap;
    tooltip = (
      <g aria-hidden="true" data-world-map-tooltip="" pointerEvents="none" transform={`translate(${tx} ${ty}) scale(${k})`}>
        <rect x={-w / 2 - pad} y={top} width={w + pad * 2} height={h} rx="6" className="fill-[var(--tooltip-bg,var(--color-inverse-surface))]" />
        <text ref={textRef} x="0" y={top + h / 2} textAnchor="middle" dominantBaseline="central" className="fill-[var(--tooltip-fg,var(--color-inverse-on-surface))] text-label-md">
          {tipText}
        </text>
      </g>
    );
  }

  const leave = (code: string) => setActive((a) => (a === code ? null : a));

  return (
    <figure ref={ref} aria-label={name} data-world-map="" className={cn('relative m-0 min-w-0', className)} {...props}>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="block h-auto w-full">
        <path d={land()} aria-hidden="true" fill="none" strokeWidth="2.4" strokeLinecap="round" className="stroke-[var(--color-outline-variant)]" />
        {shown.map((p) => {
          const text = `${nameOf(p.code)}: ${say(p)}`;
          return (
            <g
              key={p.code}
              tabIndex={0}
              role={onSelect ? 'button' : 'img'}
              aria-label={text}
              data-country={p.code}
              className={cn('group outline-none', onSelect && 'cursor-pointer')}
              onPointerEnter={() => setActive(p.code)}
              onPointerLeave={() => leave(p.code)}
              onFocus={() => setActive(p.code)}
              onBlur={() => leave(p.code)}
              onClick={onSelect ? () => onSelect(p.country) : undefined}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setActive(null);
                else if (onSelect && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelect(p.country);
                }
              }}
            >
              <circle cx={p.x} cy={p.y} r={p.r + 2.5} className="fill-chart-1 opacity-25" />
              <circle cx={p.x} cy={p.y} r={p.r} strokeWidth="1" data-world-map-point="" className="fill-chart-1 stroke-[var(--color-surface)]" />
              <circle cx={p.x} cy={p.y} r={p.r + 4.5} fill="none" strokeWidth="1.5" className="stroke-[var(--color-primary)] opacity-0 group-focus-visible:opacity-100" />
            </g>
          );
        })}
        {tooltip}
      </svg>
      {shown.length === 0 ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="rounded-full bg-[var(--color-surface-container)] px-3 py-1 text-label-md text-[var(--color-on-surface-variant)]">{t.chartNoData}</span>
        </div>
      ) : (
        <table className="sr-only">
          <caption>{name}</caption>
          <thead>
            <tr>
              <th scope="col">{t.worldMapCountry}</th>
              <th scope="col">{t.chartValue}</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.code}>
                <th scope="row">{nameOf(p.code)}</th>
                <td>{say(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </figure>
  );
});

WorldMap.displayName = 'WorldMap';
