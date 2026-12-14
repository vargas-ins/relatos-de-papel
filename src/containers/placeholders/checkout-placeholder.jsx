import { useNavigate } from 'react-router'
import { CATALOG_PATH } from '../../constants/paths'
import { formatPrice } from '../../helpers/format-price'
import { useCart } from '../../hooks/use-cart'
import { Button } from '../../ui/button/button'
import { PageAccentTitle } from '../../ui/titles/page-accent-title'

export const CheckoutPlaceholder = () => {
  const { items, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()

  const handleConfirm = () => {
    alert('¡Gracias por tu compra!')
    clearCart()
    navigate(CATALOG_PATH)
  }

  return (
    <section className="flex flex-col items-start gap-3">
      <PageAccentTitle>Checkout · provisional</PageAccentTitle>
      <h1>Resumen del pedido</h1>
      <p className="font-sans text-lg text-ink-600">
        {items.length} títulos · {formatPrice(totalPrice)}
      </p>
      <Button onClick={handleConfirm} disabled={items.length === 0}>
        Confirmar compra
      </Button>
    </section>
  )
}
