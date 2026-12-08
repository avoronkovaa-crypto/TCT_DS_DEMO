// Figma: "Button" (3:88) and "Button Group" (67:1164)
import type { ButtonHTMLAttributes, ReactNode } from 'react'

const variants = {
  primary: 'neon-button text-[color:var(--color-fg-on-accent)]',
  // Inset outline, as documented in Figma: it must not change the 36px height.
  secondary:
    'control control-press bg-[var(--color-bg-default)] text-[color:var(--color-fg-primary)] shadow-[inset_0_0_0_var(--border-width-100)_var(--color-border-default)] hover:bg-[var(--color-bg-muted)] focus-visible:bg-[var(--color-bg-muted)]',
  ghost:
    'control control-press bg-transparent text-[color:var(--color-fg-accent)] hover:bg-[var(--color-bg-muted)] focus-visible:bg-[var(--color-bg-muted)]',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants
  /** Leading 20px icon asset. Omit for no icon. */
  icon?: string
  /** Renders a link with the button look. Figma: "Use a link for navigation". */
  href?: string
}

export function Button({ variant = 'primary', icon, href, children, ...props }: ButtonProps) {
  const className = `type-label-medium inline-flex shrink-0 cursor-pointer items-center justify-center gap-[var(--space-200)] rounded-[var(--radius-full)] px-[var(--space-400)] py-[var(--space-200)] whitespace-nowrap ${variants[variant]}`
  const content = (
    <>
      {icon && <img src={icon} alt="" width={20} height={20} />}
      {children}
    </>
  )
  if (href) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={className} {...props}>
      {content}
    </button>
  )
}

export function ButtonGroup({ children }: { children: ReactNode }) {
  return <div className="flex shrink-0 items-center gap-[var(--space-400)]">{children}</div>
}
