import { FaShoppingCart } from 'react-icons/fa'
import { useCart } from '../../hooks/use-cart'
import { useCartVisibility } from '../../hooks/use-cart-visibility'

export const CartButton = () => {
  const isVisible = useCartVisibility()
  const { totalItems, openCart } = useCart()

  if (!isVisible) return null

  const label = totalItems === 1 ? 'libro' : 'libros'

  return (
    <button
      type="button"
      onClick={openCart}
      aria-haspopup="dialog"
      aria-label={`Abrir carrito, ${totalItems} ${label}`}
      className="relative flex size-10 shrink-0 items-center justify-center rounded-lg border border-border-card-hover text-ink-900 transition-colors hover:text-terracotta-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600"
    >
      <FaShoppingCart size={16} aria-hidden="true" />
      {totalItems > 0 && (
        <span
          aria-hidden="true"
          className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta-600 px-1 text-xs font-bold text-paper-50"
        >
          {totalItems}
        </span>
      )}
    </button>
  )
}
