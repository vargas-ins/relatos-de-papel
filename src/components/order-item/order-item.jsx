// Un pedido de la lista «Últimos pedidos» (vista 7, perfil).
// Lógica: Victor. Estilos (CSS, clases de Tailwind): generados con IA, declarado en el registro de IA.
export const OrderItem = ({ id, date, status, total, books }) => {
  // El switch elige las clases de la «pastilla» del estado (CASE de PL/SQL).
  const getStatusColor = (status) => {
    switch (status) {
      case 'Procesando':
        return 'bg-accent-soft text-accent-strong'
      case 'En camino':
        return 'border border-ink-900 text-ink-900'
      case 'Entregado':
        return 'bg-sage-500 text-paper-50'
      default:
        return 'border border-ink-400 text-ink-400 line-through'
    }
  }

  return (
    <div className="flex flex-col gap-3 p-5 bg-paper-200 rounded-lg border border-border-card sm:flex-row sm:items-center sm:gap-6">
      {/* Columna izquierda: número, fecha y libros */}
      <div className="flex flex-col gap-1 flex-1 min-w-0">
        <span className="font-semibold">Pedido #{id}</span>
        <span className="text-sm text-ink-600">
          {date} · {books.length} libro(s)
        </span>
        <ul className="text-sm list-disc pl-5">
          {books.map((book) => (
            <li key={book.bookId}>{book.title}</li>
          ))}
        </ul>
      </div>
      {/* Centro: el estado como «pastilla» */}
      <span
        className={`self-start sm:self-auto rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap ${getStatusColor(status)}`}
      >
        {status}
      </span>
      {/* Derecha: el importe */}
      <span className="font-display text-xl text-accent-strong whitespace-nowrap sm:w-28 sm:text-right">
        {`€ ${Number(total).toFixed(2)}`}
      </span>
    </div>
  )
}
