// Kilometers driven: a glowing line over a fading, finely striped area, with a few called-out
// points (after the reference chart). The month row underneath is the accessible list of values.
import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'

export type MonthValue = { month: string; label: string; value: number }
export type Callout = { index: number; caption: string }

const MIN_PLOT_HEIGHT = 216 // The old 240px chart, less the month row (16px) and its 8px gap.
const HEADROOM = 80 // Room above the highest point for its callout.
const MARKER_RADIUS = 7
const format = new Intl.NumberFormat('en-US').format

const sign = (n: number) => (n < 0 ? -1 : 1)

// Monotone cubic through the points (d3's curveMonotoneX): smooth, yet every peak and dip
// stays on a real value and the curve never overshoots between months.
function monotonePath(points: [number, number][]) {
  const n = points.length
  const slopes = points.slice(1).map(([x, y], i) => (y - points[i][1]) / (x - points[i][0]))
  const tangents = points.map(([x], i) => {
    if (i === 0 || i === n - 1) return 0
    const [s0, s1] = [slopes[i - 1], slopes[i]]
    const [h0, h1] = [x - points[i - 1][0], points[i + 1][0] - x]
    const p = (s0 * h1 + s1 * h0) / (h0 + h1)
    return (sign(s0) + sign(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0
  })
  tangents[0] = (3 * slopes[0] - tangents[1]) / 2
  tangents[n - 1] = (3 * slopes[n - 2] - tangents[n - 2]) / 2
  let d = `M${points[0][0]},${points[0][1]}`
  for (let i = 0; i < n - 1; i++) {
    const [[x0, y0], [x1, y1]] = [points[i], points[i + 1]]
    const dx = (x1 - x0) / 3
    d += ` C${x0 + dx},${y0 + dx * tangents[i]} ${x1 - dx},${y1 - dx * tangents[i + 1]} ${x1},${y1}`
  }
  return d
}

export function MileageChart({ data, callouts, unit }: { data: MonthValue[]; callouts: Callout[]; unit: string }) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, '')
  const plot = useRef<HTMLDivElement>(null)
  const [{ width, height: plotHeight }, setSize] = useState({ width: 0, height: MIN_PLOT_HEIGHT })
  const [active, setActive] = useState<number | null>(null)

  useLayoutEffect(() => {
    const el = plot.current!
    const measure = ({ width, height }: { width: number; height: number }) => setSize({ width, height })
    measure(el.getBoundingClientRect())
    const observer = new ResizeObserver(([entry]) => measure(entry.contentRect))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const n = data.length
  const top = Math.max(...data.map((d) => d.value))
  const points = data.map((d, i): [number, number] => [
    ((i + 0.5) / n) * width,
    plotHeight - (d.value / top) * (plotHeight - HEADROOM),
  ])
  const line = width ? monotonePath(points) : ''
  const area = width ? `${line} L${points[n - 1][0]},${plotHeight} L${points[0][0]},${plotHeight} Z` : ''
  const low = data.reduce((a, b) => (b.value < a.value ? b : a))
  const high = data.reduce((a, b) => (b.value > a.value ? b : a))

  const pick = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    setActive(Math.min(n - 1, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * n))))
  }
  const step = (e: KeyboardEvent<HTMLDivElement>) => {
    const next = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
    if (e.key === 'Home') setActive(0)
    else if (e.key === 'End') setActive(n - 1)
    else if (next) setActive((i) => Math.min(n - 1, Math.max(0, (i ?? n - 1) + next)))
    else return
    e.preventDefault()
  }

  const marker = (i: number, entering: boolean) => (
    <span
      key={`marker-${i}`}
      className={`${entering ? 'mileage-marker' : ''} chart-marker pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full`}
      style={{ left: points[i][0], top: points[i][1], '--x': (i + 0.5) / n } as CSSProperties}
    />
  )

  return (
    <div className="flex min-w-[360px] flex-1 flex-col gap-[var(--space-200)]">
      <div
        ref={plot}
        role="img"
        tabIndex={0}
        aria-label={`Line chart, ${data[0].label} to ${data[n - 1].label}. Lowest ${low.label}, ${format(low.value)}; highest ${high.label}, ${format(high.value)} ${unit}. Use the arrow keys to read each month.`}
        className="mileage-plot relative min-h-[216px] flex-1 rounded-[var(--radius-100)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--color-border-focus)]"
        onPointerMove={pick}
        onPointerLeave={() => setActive(null)}
        onFocus={() => setActive((i) => i ?? n - 1)}
        onBlur={() => setActive(null)}
        onKeyDown={step}
      >
        {width > 0 && (
          <svg aria-hidden="true" className="mileage-chart-reveal absolute inset-0 overflow-visible" width={width} height={plotHeight}>
            <defs>
              <linearGradient id={`${id}-area`} gradientUnits="userSpaceOnUse" x1="0" y1={HEADROOM} x2="0" y2={plotHeight}>
                <stop offset="0" style={{ stopColor: 'var(--chart-line)', stopOpacity: 0.55 }} />
                <stop offset="0.6" style={{ stopColor: 'var(--chart-line)', stopOpacity: 0.14 }} />
                <stop offset="1" style={{ stopColor: 'var(--chart-line)', stopOpacity: 0 }} />
              </linearGradient>
              {/* Fine vertical hairlines in the fill, strongest under the line and gone by the baseline. */}
              <pattern id={`${id}-stripes`} patternUnits="userSpaceOnUse" width="4" height={plotHeight}>
                <rect width="1" height={plotHeight} style={{ fill: 'var(--chart-stripe)' }} />
              </pattern>
              <linearGradient id={`${id}-fade`} gradientUnits="userSpaceOnUse" x1="0" y1={HEADROOM} x2="0" y2={plotHeight}>
                <stop offset="0" stopColor="#fff" />
                <stop offset="0.9" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <mask id={`${id}-stripe-mask`}>
                <rect width={width} height={plotHeight} fill={`url(#${id}-fade)`} />
              </mask>
              <filter id={`${id}-glow`} x="-10%" y="-60%" width="120%" height="220%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>
            <path d={area} fill={`url(#${id}-area)`} />
            <path d={area} fill={`url(#${id}-stripes)`} mask={`url(#${id}-stripe-mask)`} />
            <path d={line} fill="none" style={{ stroke: 'var(--chart-line)' }} strokeWidth="6" opacity="0.55" filter={`url(#${id}-glow)`} />
            <path d={line} fill="none" style={{ stroke: 'var(--chart-line)' }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {width > 0 && active !== null && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 w-px bg-[color-mix(in_oklch,var(--color-fg-primary)_16%,transparent)]"
            style={{ left: points[active][0], height: plotHeight }}
          />
        )}

        {width > 0 &&
          callouts.map(({ index, caption }) => (
            <div
              key={index}
              aria-hidden="true"
              className="pointer-events-none absolute -translate-x-1/2"
              style={{ left: points[index][0], bottom: plotHeight - points[index][1] + MARKER_RADIUS, '--x': (index + 0.5) / n } as CSSProperties}
            >
              <div className="mileage-callout flex flex-col items-center text-center">
                <span className="type-heading-h2 text-[color:var(--color-fg-accent)]">{format(data[index].value)}</span>
                <span className="type-caption-regular whitespace-nowrap text-[color:var(--color-fg-primary)]">{caption}</span>
                <span className="chart-leader mt-[var(--space-100)] h-[var(--space-500)] w-0" />
              </div>
            </div>
          ))}
        {width > 0 && callouts.map(({ index }) => marker(index, true))}
        {width > 0 && active !== null && !callouts.some((c) => c.index === active) && marker(active, false)}

        {width > 0 && active !== null && (
          <div
            aria-hidden="true"
            className="chart-tooltip pointer-events-none absolute flex -translate-y-1/2 flex-col rounded-[var(--radius-200)] px-[var(--space-300)] py-[var(--space-200)] whitespace-nowrap"
            style={{
              top: points[active][1],
              ...(points[active][0] > width * 0.7
                ? { right: width - points[active][0] + MARKER_RADIUS + 8 }
                : { left: points[active][0] + MARKER_RADIUS + 8 }),
            }}
          >
            <span className="type-label-medium text-[color:var(--color-fg-primary)]">{format(data[active].value)}</span>
            <span className="type-caption-regular text-[color:var(--color-fg-secondary)]">{data[active].label}</span>
          </div>
        )}
      </div>

      <ul aria-label={`Kilometers driven per month, ${unit}`} className="grid grid-cols-12">
        {data.map((d, i) => (
          <li key={d.label} className="flex justify-center">
            <span
              aria-hidden="true"
              className={`type-caption-regular ${i === active ? 'text-[color:var(--color-fg-primary)]' : 'text-[color:var(--color-fg-secondary)]'}`}
            >
              {d.month}
            </span>
            <span className="sr-only">
              {d.label}: {format(d.value)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
