// Figma: "Data Pair" (5:75). Wrap pairs in a <dl>.
export function DataPair({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-[var(--space-100)]">
      <dt className="type-caption-regular text-[color:var(--color-fg-secondary)]">{label}</dt>
      <dd className="type-body-medium">{value}</dd>
    </div>
  )
}
