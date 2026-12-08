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
  return (
    <article className="card flex min-w-0 flex-1 flex-col gap-[var(--space-300)] p-[var(--space-500)]">
      <div className="flex items-center gap-[var(--space-200)]">
        <h2 className="type-body-regular flex-1 text-[color:var(--color-fg-secondary)]">{label}</h2>
        <img src={icon} alt="" width={20} height={20} />
      </div>
      <p className="type-heading-h1 whitespace-nowrap">{value}</p>
      <p className="flex items-center gap-[var(--space-100)] whitespace-nowrap">
        <img src={trend === 'up' ? trendUp : trendDown} alt="" width={16} height={16} />
        <span
          className={`type-label-small ${trend === 'up' ? 'text-[color:var(--color-fg-success)]' : 'text-[color:var(--color-fg-danger)]'}`}
        >
          {delta}
        </span>
        <span className="type-caption-regular text-[color:var(--color-fg-secondary)]">{period}</span>
      </p>
    </article>
  )
}
