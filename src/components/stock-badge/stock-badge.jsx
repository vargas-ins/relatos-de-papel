import { cn } from '../../helpers/merge-classes'

const LOW_STOCK = 3

const getStockState = (stock) => {
  if (stock <= 0)
    return {
      label: 'Agotado',
      className: 'bg-ink-900/10 text-ink-600',
      dot: 'bg-ink-400',
    }
  if (stock <= LOW_STOCK)
    return {
      label: stock === 1 ? 'Última unidad' : `Últimas ${stock} unidades`,
      className: 'bg-terracotta-400/15 text-accent-strong',
      dot: 'bg-terracotta-600',
    }
  return {
    label: 'En stock',
    className: 'bg-sage-500/15 text-[#3f5a42]',
    dot: 'bg-sage-500',
  }
}

export const StockBadge = ({ stock }) => {
  const { label, className, dot } = getStockState(stock)

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold',
        className,
      )}
    >
      <span aria-hidden="true" className={cn('size-2 rounded-full', dot)} />
      {label}
    </span>
  )
}
