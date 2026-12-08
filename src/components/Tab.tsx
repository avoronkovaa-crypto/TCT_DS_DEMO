// Figma: "Tab" (3:186), State=Active / Default
export function Tab({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      className={`control cursor-pointer pb-[var(--space-300)] whitespace-nowrap ${
        active
          ? 'type-body-semibold border-b-[length:var(--border-width-200)] border-[var(--color-border-selected)] text-[color:var(--color-fg-accent)]'
          : 'type-body-medium text-[color:var(--color-fg-secondary)] hover:text-[color:var(--color-fg-primary)] focus-visible:text-[color:var(--color-fg-primary)]'
      }`}
    >
      {label}
    </button>
  )
}
