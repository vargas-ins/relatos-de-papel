import { FaMinus, FaPlus, FaTrash } from 'react-icons/fa'
import { coverDataURI } from '../../helpers/cover-generator'
import { formatPrice } from '../../helpers/format-price'
import { cn } from '../../helpers/merge-classes'

const MAX_QUANTITY = 99

const ICON_BUTTON =
  'flex size-8 items-center justify-center rounded-lg border border-border-card-hover text-ink-900 transition-colors hover:text-terracotta-600 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600'

export const CartItem = ({ item, onRemove, onQuantityChange }) => {
  const { id, title, author, price, color, variant, quantity } = item
  const cover = coverDataURI({ title, author, color, variant })

  return (
    <li className="flex gap-4 border-b border-border-card py-4 last:border-b-0">
      <img
        src={cover}
        alt={`Portada de ${title}`}
        width="64"
        height="96"
        className="h-24 w-16 shrink-0 rounded-sm object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="font-semibold text-ink-900">{title}</span>
        <span className="text-sm text-ink-600">{author}</span>
        <span className="font-semibold text-accent-strong">
          {formatPrice(price)}
        </span>
        <fieldset className="mt-auto flex items-center gap-2 border-0 p-0 pt-2">
          <legend className="sr-only">{`Cantidad de ${title}`}</legend>
          <button
            type="button"
            className={ICON_BUTTON}
            aria-label={`Quitar una unidad de ${title}`}
            disabled={quantity <= 1}
            onClick={() => onQuantityChange(id, quantity - 1)}
          >
            <FaMinus size={10} aria-hidden="true" />
          </button>
          <span
            aria-live="polite"
            className="min-w-6 text-center font-semibold tabular-nums"
          >
            {quantity}
          </span>
          <button
            type="button"
            className={ICON_BUTTON}
            aria-label={`Agregar una unidad de ${title}`}
            disabled={quantity >= MAX_QUANTITY}
            onClick={() => onQuantityChange(id, quantity + 1)}
          >
            <FaPlus size={10} aria-hidden="true" />
          </button>
        </fieldset>
      </div>
      <button
        type="button"
        onClick={() => onRemove(id)}
        aria-label={`Eliminar ${title} del carrito`}
        className={cn(ICON_BUTTON, 'shrink-0 self-start')}
      >
        <FaTrash size={12} aria-hidden="true" />
      </button>
    </li>
  )
}
