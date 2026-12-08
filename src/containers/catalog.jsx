import { BookItem } from '../components/book-item/book-item'
import { useBookList } from '../hooks/use-book-list'
import { Button } from '../ui/button/button'
import { PageAccentTitle } from '../ui/titles/page-accent-title'

export const Catalog = () => {
  const { books, loading, hasMore, getMoreBooks } = useBookList()

  return (
    <section className="flex flex-col w-full justify-between gap-2">
      <PageAccentTitle>Catálogo</PageAccentTitle>
      <h1>Descubre tu próxima lectura</h1>
      <p className="font-sans text-lg text-ink-600 ">
        Busca por título o autor para encontrar algo que te guste.
      </p>

      <div className="grid grid-cols-5 mt-8 w-full gap-y-6">
        {books.map((book) => (
          <BookItem key={book.id} {...book} />
        ))}
      </div>

      {loading && 'loading...'}
      {hasMore && !loading && (
        <div className="flex w-full justify-center mt-4">
          <Button variant="secondary" className="w-fit" onClick={getMoreBooks}>
            Mostrar más
          </Button>
        </div>
      )}
    </section>
  )
}
