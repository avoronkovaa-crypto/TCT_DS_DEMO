// Figma: "Text Field" (3:154), states Default / Focus / Invalid
import { useId, type InputHTMLAttributes } from 'react'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  /** Leading 20px icon asset. */
  icon?: string
  helper?: string
  /** Shows the Invalid state, with this message in place of the helper. */
  error?: string
}

export function TextField({ label, icon, helper, error, ...props }: TextFieldProps) {
  const id = useId()
  const message = error ?? helper
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-[var(--space-100)]">
      <label htmlFor={id} className="type-label-small">
        {label}
      </label>
      <div
        className={`flex min-h-10 items-center gap-[var(--space-200)] rounded-[var(--radius-200)] border-[length:var(--border-width-100)] px-[var(--space-300)] py-[var(--space-200)] focus-within:border-[length:var(--border-width-200)] focus-within:border-[var(--color-border-focus)] ${
          error ? 'border-[var(--color-border-danger)]' : 'border-[var(--color-border-default)]'
        }`}
      >
        {icon && <img src={icon} alt="" width={20} height={20} />}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? `${id}-message` : undefined}
          className="type-body-regular w-full min-w-0 bg-transparent outline-none"
          {...props}
        />
      </div>
      {message && (
        <p
          id={`${id}-message`}
          className={`type-caption-regular ${error ? 'text-[color:var(--color-fg-danger)]' : 'text-[color:var(--color-fg-secondary)]'}`}
        >
          {message}
        </p>
      )}
    </div>
  )
}
