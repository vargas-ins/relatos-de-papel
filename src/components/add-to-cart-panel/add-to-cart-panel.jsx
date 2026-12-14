import { useState } from 'react'
import { FaCartPlus, FaShippingFast } from 'react-icons/fa'
import { formatPrice } from '../../helpers/format-price'
import { useCart } from '../../hooks/use-cart'
import { Button } from '../../ui/button/button'
import { QuantitySelector } from '../quantity-selector/quantity-selector'
import { StockBadge } from '../stock-badge/stock-badge'

// Único punto de la aplicación desde el que se puede añadir un libro al carrito.
export const AddToCartPanel = ({ book }) => {
  const { items, addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)

  const inCart = items.find((item) => item.id === book.id)?.quantity ?? 0
  const available = Math.max(book.stock - inCart, 0)
  const canAdd = available > 0
  const selected = Math.min(quantity, Math.max(available, 1))

  const handleAdd = () => {
    if (!canAdd) return
    addToCart(book, selected)
    setQuantity(1)
  }

  return (
    <div className="flex w-full flex-col gap-5 rounded-card border border-border-card bg-paper-200 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-display text-h3 text-accent-strong">
          {formatPrice(book.price)}
        </span>
        <StockBadge stock={book.stock} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <QuantitySelector
          value={selected}
          max={available}
          onChange={setQuantity}
          disabled={!canAdd}
        />
        <Button
          className="flex-1 disabled:cursor-not-allowed disabled:bg-ink-400 disabled:opacity-60 [&>span]:justify-center"
          onClick={handleAdd}
          disabled={!canAdd}
          aria-disabled={!canAdd}
        >
          <FaCartPlus size={16} aria-hidden="true" />
          {book.stock === 0 ? 'Sin existencias' : 'Añadir al carrito'}
        </Button>
      </div>

      <div className="flex flex-col gap-1 text-sm text-ink-600">
        {inCart > 0 && (
          <p className="font-semibold text-ink-900">
            {`Ya tienes ${inCart} ${inCart === 1 ? 'unidad' : 'unidades'} en tu carrito.`}
          </p>
        )}
        {inCart > 0 && !canAdd && book.stock > 0 && (
          <p>Has añadido todas las unidades disponibles.</p>
        )}
        <p className="flex items-center gap-2">
          <FaShippingFast size={14} aria-hidden="true" />
          Envío en 48–72 horas. Sigue tu pedido desde tu perfil.
        </p>
      </div>
    </div>
  )
}
