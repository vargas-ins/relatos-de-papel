const buildSpecs = (book) => [
  { label: 'Autor', value: book.author },
  { label: 'Género', value: book.genre },
  { label: 'Primera edición', value: book.year ?? '—' },
  { label: 'Editorial', value: book.publisher },
  { label: 'Encuadernación', value: book.binding },
  { label: 'Páginas', value: book.pages },
  { label: 'Idioma', value: book.language },
  { label: 'ISBN', value: book.isbn },
]

export const BookSpecs = ({ book }) => (
  <section aria-labelledby="book-specs-title" className="flex flex-col gap-4">
    <h2 id="book-specs-title" className="text-h4 text-ink-900">
      Ficha técnica
    </h2>
    <dl className="grid grid-cols-1 overflow-hidden rounded-card border border-border-card lg:grid-cols-2">
      {buildSpecs(book).map(({ label, value }) => (
        <div
          key={label}
          className="flex justify-between gap-4 border-b border-border-card px-4 py-3 odd:bg-paper-50 even:bg-paper-200/60"
        >
          <dt className="text-sm text-ink-600">{label}</dt>
          <dd className="m-0 text-right text-sm font-semibold text-ink-900">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  </section>
)
