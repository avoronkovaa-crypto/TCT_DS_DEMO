// Figma: "KPI Card" (3:121), variants Trend=Up / Trend=Down
import trendDown from '../assets/icons/trend-down.svg'
import trendUp from '../assets/icons/trend-up.svg'

export type KpiCardProps = {
  label: string
  value: string
  icon: string
  trend: 'up' | 'down'
  delta: string
  /** Text after the delta. */
  period?: string
}

export function KpiCard({ label, value, icon, trend, delta, period = 'vs last month' }: KpiCardProps) {
  const tone = trend === 'up' ? 'text-[color:var(--color-fg-success)]' : 'text-[color:var(--color-fg-danger)]'
  const arrow = trend === 'up' ? trendUp : trendDown
  return (
    <article className="card flex min-w-0 flex-1 flex-col gap-[var(--space-300)] p-[var(--space-600)]">
      <div className="flex items-center gap-[var(--space-200)]">
        <h2 className="type-label-small caps-label flex-1 text-[color:var(--color-fg-secondary)]">{label}</h2>
        {/* A barely-there light tile: radius 8, padding 12. */}
        <span className="kpi-icon flex shrink-0 items-center justify-center rounded-[var(--radius-300)] p-[var(--space-300)]">
          <img src={icon} alt="" width={20} height={20} />
        </span>
      </div>
      <p className="type-display-large whitespace-nowrap">{value}</p>
      <p className={`flex items-center gap-[var(--space-100)] whitespace-nowrap ${tone}`}>
        {/* The arrow file is a mask, so it takes the delta's colour whatever it was drawn in. */}
        <span
          aria-hidden="true"
          className="size-4 shrink-0 bg-current"
          style={{ maskImage: `url("${arrow}")`, maskSize: 'contain', maskRepeat: 'no-repeat' }}
        />
        <span className="type-label-small delta-figure">{delta}</span>
        <span className="type-caption-regular text-[color:var(--color-fg-secondary)]">{period}</span>
      </p>
    </article>
  )
}
