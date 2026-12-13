import { formatPrice } from '../../helpers/format-price'
import { Button } from '../../ui/button/button'

export const CartSummary = ({ totalItems, totalPrice, onCheckout }) => {
  const label = totalItems === 1 ? 'libro' : 'libros'

  return (
    <div className="flex flex-col gap-4 border-t border-border-card bg-paper-200 px-6 py-5">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-ink-600">
          Total ({totalItems} {label})
        </span>
        <span className="font-display text-h4 text-accent-strong">
          {formatPrice(totalPrice)}
        </span>
      </div>
      <Button
        onClick={onCheckout}
        className="w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600 [&>span]:justify-center"
      >
        Proceder al pago
      </Button>
    </div>
  )
}
