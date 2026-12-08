// Figma: "Filter Chip" (3:179), State=Selected / Default
export function FilterChip({ label, count, selected = false }: { label: string; count: string; selected?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      // Inset outline: like the Figma stroke, it must not change the 36px height.
      className={`control control-press flex cursor-pointer items-center gap-[var(--space-200)] rounded-[var(--radius-full)] px-[var(--space-300)] py-[var(--space-200)] whitespace-nowrap ${
        selected
          ? 'bg-[var(--color-bg-accent)] text-[color:var(--color-fg-on-accent)]'
          : 'shadow-[inset_0_0_0_var(--border-width-100)_var(--color-border-default)] hover:bg-[var(--color-bg-muted)] focus-visible:bg-[var(--color-bg-muted)]'
      }`}
    >
      <span className="type-label-medium">{label}</span>
      <span
        className={`type-caption-regular ${selected ? 'text-[color:var(--color-fg-on-accent-muted)]' : 'text-[color:var(--color-fg-secondary)]'}`}
      >
        {count}
      </span>
    </button>
  )
}
