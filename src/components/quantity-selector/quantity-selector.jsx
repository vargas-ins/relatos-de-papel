import { FaMinus, FaPlus } from 'react-icons/fa'

const ICON_BUTTON =
  'flex size-10 items-center justify-center rounded-lg border border-border-card-hover bg-paper-50 text-ink-900 transition-colors hover:text-terracotta-600 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600'

export const QuantitySelector = ({
  value,
  min = 1,
  max,
  onChange,
  disabled = false,
}) => (
  <fieldset
    className="flex items-center gap-3 border-0 p-0"
    disabled={disabled}
  >
    <legend className="sr-only">Cantidad</legend>
    <button
      type="button"
      className={ICON_BUTTON}
      aria-label="Quitar una unidad"
      disabled={value <= min}
      onClick={() => onChange(value - 1)}
    >
      <FaMinus size={12} aria-hidden="true" />
    </button>
    <output
      aria-live="polite"
      className="min-w-8 text-center text-lg font-semibold tabular-nums"
    >
      {value}
    </output>
    <button
      type="button"
      className={ICON_BUTTON}
      aria-label="Agregar una unidad"
      disabled={value >= max}
      onClick={() => onChange(value + 1)}
    >
      <FaPlus size={12} aria-hidden="true" />
    </button>
  </fieldset>
)
