// Un pedido de la lista «Últimos pedidos» (vista 7, perfil).
// Modelo: Profile.jsx del código de apoyo del profesor
// (DWFS-V2-GLOBAL/02_React/Codigo de apoyo/front-end-supplies-06-navegabilidad-context-routes), líneas 14-21 y 106-137.

// HUECO 1 · las props. Abrí src/mocks/order-list.js: cada pedido tiene 5 campos (id, date, status, total, items).
// Escribilos dentro de las llaves, separados por coma (como en tu ProfileCard).
export const OrderItem = ({ id, date, status, total, books }) => {
  // HUECO 2 · función que elige el color según el estado. El profesor usa switch (líneas 14-21):
  //   switch (status) { case "entregado": return "status-delivered"; ... default: return "status-default"; }
  // switch es el CASE de PL/SQL. Completá el texto de cada case con los estados de order-list.js.
  const getStatusColor = (status) => {
    switch (status) {
      case 'En camino':
        return 'text-terracotta-600'
      case 'Entregado':
        return 'text-sage-500'
      default:
        return 'text-ink-600'
    }
  }

  // Estilos (CSS) generados con IA: el enunciado lo permite. Declarado en registro-IA.md.
  return (
    <div className="flex flex-col gap-1 p-4 bg-paper-200 rounded-lg border border-border-card">
      <div className="flex justify-between">
        {/* HUECO 3 · el número del pedido (el profesor: #{order.id}; acá la prop se llama directo, sin "order."). */}
        <span className="font-semibold">Pedido {id}</span>
        {/* HUECO 4 · llamar a la función del hueco 2 pasándole el estado, y mostrar el estado. */}
        {/* El profesor: className={`order-status ${getStatusColor(order.status)}`} */}
        <span className={`text-sm font-semibold ${getStatusColor(status)}`}>
          {status}
        </span>
      </div>
      {/* HUECO 5 · la fecha y cuántos libros tiene. El profesor: Productos ({order.items.length}). */}
      <span className="text-sm text-ink-600">
        {date} · {books.length} libro(s)
      </span>
      {/* HUECO 6 · un renglón por libro. El profesor (líneas 121-127):
            {order.items.map((item, index) => (
              <div key={index}> ... {item.name} ... </div>
            ))}
          Acá: recorré items, y por cada item un <li> con key={item.bookId} y el título (item.title). */}
      <ul className="text-sm list-disc pl-5">
        {books.map((book) => (
          <li key={book.bookId}>{book.title}</li>
        ))}
      </ul>
      <span className="text-accent-strong font-semibold">
        {`€ ${Number(total).toFixed(2)}`}
      </span>
    </div>
  )
}
