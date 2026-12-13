import { useEffect, useRef } from 'react'
import { FaBookOpen, FaTimes } from 'react-icons/fa'
import { useNavigate } from 'react-router'
import { CATALOG_PATH, CHECKOUT_PATH } from '../../constants/paths'
import { cn } from '../../helpers/merge-classes'
import { useBodyScrollLock } from '../../hooks/use-body-scroll-lock'
import { useCart } from '../../hooks/use-cart'
import { useCartVisibility } from '../../hooks/use-cart-visibility'
import { useEscapeKey } from '../../hooks/use-escape-key'
import { Button } from '../../ui/button/button'
import { CartItem } from '../cart-item/cart-item'
import { CartSummary } from '../cart-summary/cart-summary'

const EmptyCart = ({ onExplore }) => (
  <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
    <FaBookOpen size={40} className="text-accent-soft" aria-hidden="true" />
    <p className="font-display text-h4 text-ink-900">Tu carrito está vacío</p>
    <p className="text-ink-600">
      Cuando encuentres un libro que te guste, entra a su ficha y agrégalo aquí
      para llevártelo a casa.
    </p>
    <Button variant="secondary" onClick={onExplore}>
      Explorar el catálogo
    </Button>
  </div>
)

export const CartDrawer = () => {
  const navigate = useNavigate()
  const isVisible = useCartVisibility()
  const {
    items,
    isOpen,
    totalItems,
    totalPrice,
    closeCart,
    removeFromCart,
    updateQuantity,
  } = useCart()
  const closeButtonRef = useRef(null)
  const isActive = isOpen && isVisible

  useEscapeKey(isActive, closeCart)
  useBodyScrollLock(isActive)

  useEffect(() => {
    if (!isVisible) closeCart()
  }, [isVisible, closeCart])

  useEffect(() => {
    if (!isActive) return

    const trigger = document.activeElement
    closeButtonRef.current?.focus()

    return () => trigger?.focus?.()
  }, [isActive])

  if (!isVisible) return null

  const handleCheckout = () => {
    closeCart()
    navigate(CHECKOUT_PATH)
  }

  const handleExplore = () => {
    closeCart()
    navigate(CATALOG_PATH)
  }

  return (
    <div
      inert={!isOpen}
      className={cn(
        'fixed inset-0 z-50 transition-[visibility] duration-0',
        isOpen ? 'visible delay-0' : 'invisible delay-300',
      )}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Cerrar carrito"
        onClick={closeCart}
        className={cn(
          'absolute inset-0 h-full w-full cursor-default bg-ink-900/50 transition-opacity duration-300 ease-out motion-reduce:transition-none',
          isOpen ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className={cn(
          'absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-paper-50 shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <header className="flex items-center justify-between border-b border-border-card px-6 py-4">
          <h2 id="cart-title" className="text-h4">
            Tu carrito
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
            className="flex size-10 items-center justify-center rounded-lg text-ink-900 transition-colors hover:text-terracotta-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600"
          >
            <FaTimes size={16} aria-hidden="true" />
          </button>
        </header>
        {items.length === 0 ? (
          <EmptyCart onExplore={handleExplore} />
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={removeFromCart}
                  onQuantityChange={updateQuantity}
                />
              ))}
            </ul>
            <CartSummary
              totalItems={totalItems}
              totalPrice={totalPrice}
              onCheckout={handleCheckout}
            />
          </>
        )}
      </div>
    </div>
  )
}
