// Figma: "Status Badge" (3:75)
// A text-only pill (after the pill reference): tinted fill, thin outline and label
// all in the status colour. No dot or icon.
const statuses = {
  active: {
    label: 'Active',
    colors: 'bg-[var(--color-bg-success-subtle)] text-[color:var(--color-fg-success)]',
  },
  maintenance: {
    label: 'Maintenance',
    colors: 'bg-[var(--color-bg-warning-subtle)] text-[color:var(--color-fg-warning)]',
  },
  alert: {
    label: 'Alert',
    colors: 'bg-[var(--color-bg-danger-subtle)] text-[color:var(--color-fg-danger)]',
  },
  outOfService: {
    label: 'Out of service',
    colors: 'bg-[var(--color-bg-muted)] text-[color:var(--color-fg-neutral)]',
  },
}

export type Status = keyof typeof statuses

export function StatusBadge({ status }: { status: Status }) {
  const { label, colors } = statuses[status]
  return (
    <span
      className={`type-label-small neon-badge inline-flex shrink-0 items-center rounded-[var(--radius-full)] px-[var(--space-200)] py-[var(--space-50)] whitespace-nowrap ${colors}`}
    >
      {label}
    </span>
  )
}
