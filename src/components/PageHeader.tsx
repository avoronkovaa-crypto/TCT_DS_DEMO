// Figma: the "Page header" / "Titles" frames shared by screens 01, 02 and 04
import type { ReactNode } from 'react'

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  /** Actions on the right. */
  children?: ReactNode
}) {
  return (
    <header className="flex items-center gap-[var(--space-400)]">
      <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-100)]">
        <h1 className="type-heading-h1">{title}</h1>
        <p className="type-body-regular text-[color:var(--color-fg-secondary)]">{subtitle}</p>
      </div>
      {children}
    </header>
  )
}
