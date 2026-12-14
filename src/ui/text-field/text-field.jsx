import { cn } from '../../helpers/merge-classes'

export const TextField = ({ id, label, error, className, ...rest }) => {
  const errorId = `${id}-error`

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-sans text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'h-12 rounded-lg border bg-paper-50 px-4 font-sans text-ink-900 placeholder:text-ink-400',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600',
          error ? 'border-terracotta-600' : 'border-border-card-hover',
          className,
        )}
        {...rest}
      />
      {error && (
        <p id={errorId} className="text-sm text-accent-strong">
          {error}
        </p>
      )}
    </div>
  )
}
