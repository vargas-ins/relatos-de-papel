import { OrderItem } from '../order-item/order-item'
export const OrderList = ({ orders }) => {
  return (
    <div className="flex flex-col gap-4 flex-1">
      <h2 className="text-accent-strong">Últimos pedidos</h2>
      {orders.map((order) => (
        <OrderItem
          key={order.id}
          id={order.id}
          date={order.date}
          status={order.status}
          total={order.total}
          books={order.books}
        />
      ))}
    </div>
  )
}
