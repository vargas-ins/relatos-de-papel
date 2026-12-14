const Bar = ({ className }) => (
  <div className={`animate-pulse rounded-md bg-paper-200 ${className}`} />
)

export const BookDetailSkeleton = () => (
  <div
    role="status"
    aria-live="polite"
    className="mt-8 flex flex-col gap-10 md:flex-row"
  >
    <span className="sr-only">Cargando el libro…</span>
    <Bar className="aspect-[2/3] w-full max-w-80 self-center md:self-start" />
    <div className="flex flex-1 flex-col gap-4">
      <Bar className="h-4 w-32" />
      <Bar className="h-12 w-3/4" />
      <Bar className="h-6 w-1/3" />
      <Bar className="mt-4 h-24 w-full" />
      <Bar className="h-40 w-full" />
    </div>
  </div>
)
