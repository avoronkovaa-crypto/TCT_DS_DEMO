// Figma: "Status Badge" (3:75)
import dotAmber from '../assets/icons/dot-amber.svg'
import dotGreen from '../assets/icons/dot-green.svg'
import dotRed from '../assets/icons/dot-red.svg'
import dotSlate from '../assets/icons/dot-slate.svg'

const statuses = {
  active: {
    label: 'Active',
    dot: dotGreen,
    colors: 'bg-[var(--color-bg-success-subtle)] text-[color:var(--color-fg-success)]',
  },
  maintenance: {
    label: 'Maintenance',
    dot: dotAmber,
    colors: 'bg-[var(--color-bg-warning-subtle)] text-[color:var(--color-fg-warning)]',
  },
  alert: {
    label: 'Alert',
    dot: dotRed,
    colors: 'bg-[var(--color-bg-danger-subtle)] text-[color:var(--color-fg-danger)]',
  },
  outOfService: {
    label: 'Out of service',
    dot: dotSlate,
    colors: 'bg-[var(--color-bg-muted)] text-[color:var(--color-fg-neutral)]',
  },
}

export type Status = keyof typeof statuses

export function StatusBadge({ status }: { status: Status }) {
  const { label, dot, colors } = statuses[status]
  return (
    <span
      className={`type-label-small inline-flex shrink-0 items-center gap-[var(--space-100)] rounded-[var(--radius-full)] px-[var(--space-200)] py-[var(--space-50)] whitespace-nowrap ${colors}`}
    >
      <img src={dot} alt="" width={6} height={6} />
      {label}
    </span>
  )
}
