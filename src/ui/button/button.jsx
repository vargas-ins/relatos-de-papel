import { cn } from '../../helpers/merge-classes'

const VARIANTS = {
  primary: 'bg-terracotta-600 hover:bg-terracotta-400 text-paper-50',
  secondary:
    'bg-paper-50 hover:bg-paper-200 text-ink-900 border-ink-900 border-solid border-1',
  tertiary: 'bg-transparent text-ink-900 hover:text-terracotta-600',
}

export const Button = ({
  children,
  variant = 'primary',
  className,
  ...rest
}) => {
  const styles = VARIANTS[variant] ?? VARIANTS.primary

  return (
    <button
      type="button"
      className={cn(
        'rounded-lg font-sans px-5 h-12 font-bold',
        styles,
        className,
      )}
      {...rest}
    >
      <span className="flex flex-row gap-2 items-center">{children}</span>
    </button>
  )
}
