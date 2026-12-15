import { useState } from 'react'
import { useNavigate } from 'react-router'
import { CATALOG_PATH, PROFILE_PATH } from '../constants/paths'
import { formatPrice } from '../helpers/format-price'
import { useAuth } from '../hooks/use-auth'
import { useCart } from '../hooks/use-cart'
import { Button } from '../ui/button/button'
import { PageAccentTitle } from '../ui/titles/page-accent-title'

const getInitialDetails = (user) => ({
  name: user?.name ?? '',
  email: user?.email ?? '',
  street: user?.address?.street ?? '',
  city: user?.address?.city ?? '',
  postalCode: user?.address?.postalCode ?? '',
  country: user?.address?.country ?? '',
  paymentMethod: 'card',
})

const inputClassName =
  'mt-1 h-12 w-full rounded-lg border border-border-card bg-paper-50 px-3 text-ink-900 outline-none focus-visible:border-terracotta-600 focus-visible:ring-2 focus-visible:ring-terracotta-600/20'

const FormField = ({ id, label, ...inputProps }) => (
  <label htmlFor={id} className="flex flex-col text-sm font-semibold">
    {label}
    <input id={id} className={inputClassName} {...inputProps} />
  </label>
)

const EmptyCheckout = ({ onExplore }) => (
  <section className="flex w-full flex-col items-start gap-4">
    <PageAccentTitle>Tu pedido</PageAccentTitle>
    <h1 className="text-h2">No hay productos para confirmar</h1>
    <p className="text-ink-600">
      Agrega algún libro al carrito para continuar.
    </p>
    <Button onClick={onExplore}>Volver al catálogo</Button>
  </section>
)

const OrderConfirmation = ({ order, onProfile, onExplore }) => (
  <section className="flex w-full flex-col items-start gap-5">
    <PageAccentTitle>Pedido confirmado</PageAccentTitle>
    <h1 className="text-h2">¡Gracias por tu compra!</h1>
    <p className="text-ink-600">
      Registramos el pedido <strong>#{order.id}</strong>. El pago es una
      simulación y no se realizó ningún cobro.
    </p>
    <div className="w-full max-w-xl border-y border-border-card py-5">
      <p className="font-semibold">Entrega para {order.delivery.name}</p>
      <p className="text-ink-600">
        {order.delivery.street}, {order.delivery.city},{' '}
        {order.delivery.postalCode}, {order.delivery.country}
      </p>
      <p className="mt-3 text-ink-600">
        {order.books.length} {order.books.length === 1 ? 'título' : 'títulos'}
        {' · '}
        {formatPrice(order.total)}
      </p>
    </div>
    <div className="flex flex-wrap gap-3">
      <Button onClick={onProfile}>Ver mis pedidos</Button>
      <Button variant="secondary" onClick={onExplore}>
        Seguir explorando
      </Button>
    </div>
  </section>
)

export const Checkout = () => {
  const navigate = useNavigate()
  const { user, addOrder } = useAuth()
  const { items, totalItems, totalPrice, clearCart } = useCart()
  const [delivery, setDelivery] = useState(() => getInitialDetails(user))
  const [completedOrder, setCompletedOrder] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setDelivery((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const order = {
      id: `PED-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      books: items.map((item) => ({
        bookId: item.id,
        title: item.title,
        author: item.author,
        price: item.price,
        quantity: item.quantity,
      })),
      total: totalPrice,
      status: 'Procesando',
      delivery: {
        name: delivery.name.trim(),
        email: delivery.email.trim(),
        street: delivery.street.trim(),
        city: delivery.city.trim(),
        postalCode: delivery.postalCode.trim(),
        country: delivery.country.trim(),
      },
      paymentMethod: delivery.paymentMethod,
    }

    addOrder(order)
    clearCart()
    setCompletedOrder(order)
  }

  if (completedOrder) {
    return (
      <OrderConfirmation
        order={completedOrder}
        onProfile={() => navigate(PROFILE_PATH)}
        onExplore={() => navigate(CATALOG_PATH)}
      />
    )
  }

  if (items.length === 0) {
    return <EmptyCheckout onExplore={() => navigate(CATALOG_PATH)} />
  }

  return (
    <section className="flex w-full flex-col gap-5">
      <PageAccentTitle>Último paso</PageAccentTitle>
      <h1 className="text-h2">Finalizar pedido</h1>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-7">
          <fieldset className="flex flex-col gap-4">
            <legend className="mb-1 font-display text-h4">
              Datos de entrega
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                id="checkout-name"
                label="Nombre completo"
                name="name"
                autoComplete="name"
                value={delivery.name}
                onChange={handleChange}
                required
              />
              <FormField
                id="checkout-email"
                label="Correo electrónico"
                name="email"
                type="email"
                autoComplete="email"
                value={delivery.email}
                onChange={handleChange}
                required
              />
              <FormField
                id="checkout-street"
                label="Dirección"
                name="street"
                autoComplete="street-address"
                value={delivery.street}
                onChange={handleChange}
                required
              />
              <FormField
                id="checkout-city"
                label="Ciudad"
                name="city"
                autoComplete="address-level2"
                value={delivery.city}
                onChange={handleChange}
                required
              />
              <FormField
                id="checkout-postal-code"
                label="Código postal"
                name="postalCode"
                autoComplete="postal-code"
                value={delivery.postalCode}
                onChange={handleChange}
                required
              />
              <FormField
                id="checkout-country"
                label="País"
                name="country"
                autoComplete="country-name"
                value={delivery.country}
                onChange={handleChange}
                required
              />
            </div>
          </fieldset>

          <label
            htmlFor="checkout-payment"
            className="flex flex-col text-sm font-semibold"
          >
            Método de pago
            <select
              id="checkout-payment"
              name="paymentMethod"
              className={inputClassName}
              value={delivery.paymentMethod}
              onChange={handleChange}
            >
              <option value="card">Tarjeta (simulada)</option>
              <option value="delivery">Pago contra entrega</option>
            </select>
          </label>

          <Button type="submit" className="w-full sm:w-auto">
            Confirmar pedido
          </Button>
        </form>

        <aside
          aria-labelledby="checkout-summary-title"
          className="flex flex-col gap-4 border-t border-border-card pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
        >
          <h2 id="checkout-summary-title" className="text-h4">
            Resumen del pedido
          </h2>
          <ul className="flex flex-col divide-y divide-border-card">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex justify-between gap-4 py-3 first:pt-0"
              >
                <div className="min-w-0">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-ink-600">
                    {item.quantity} × {formatPrice(item.price)}
                  </p>
                </div>
                <span className="shrink-0 font-semibold">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between border-t border-border-card pt-4 font-semibold">
            <span>
              Total ({totalItems} {totalItems === 1 ? 'libro' : 'libros'})
            </span>
            <span className="font-display text-h4 text-accent-strong">
              {formatPrice(totalPrice)}
            </span>
          </div>
          <p className="text-sm text-ink-600">
            El pago se simula para esta demostración. No se solicitarán datos de
            tarjeta.
          </p>
        </aside>
      </div>
    </section>
  )
}
