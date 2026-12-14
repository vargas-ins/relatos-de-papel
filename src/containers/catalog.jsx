import { Link } from 'react-router'
import { BookItem } from '../components/book-item/book-item'
import { getBookPath } from '../constants/paths'
import { useBookList } from '../hooks/use-book-list'
import { Button } from '../ui/button/button'
import { SearchBar } from '../ui/search-bar/search-bar'
import { PageAccentTitle } from '../ui/titles/page-accent-title'

export const Catalog = () => {
  const { books, coincidences, hasMore, getMoreBooks } = useBookList()

  return (
    <section className="flex flex-col w-full justify-between gap-2">
      <PageAccentTitle>Catálogo</PageAccentTitle>
      <h1>Descubre tu próxima lectura</h1>
      <p className="font-sans text-lg text-ink-600 ">
        Busca por título o autor para encontrar algo que te guste.
      </p>
      <SearchBar className="inline-flex md:hidden mt-3" />
      {coincidences !== null && (
        <p className="font-sans text-sm text-ink-900 ">
          {coincidences} coincidencias de búsqueda.
        </p>
      )}
      <div className="grid grid-cols-[repeat(2,13.75rem)] md:grid-cols-[repeat(3,13.75rem)] lg:grid-cols-[repeat(4,13.75rem)] 2xl:grid-cols-[repeat(5,13.75rem)] col-span-full mt-8 w-full gap-y-6 gap-x-2  justify-between">
        {books.map((book) => (
          <Link
            key={book.id}
            to={getBookPath(book.id)}
            aria-label={`Ver ${book.title}, de ${book.author}`}
            className="block rounded-lg transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600"
          >
            <BookItem {...book} />
          </Link>
        ))}
      </div>
      {hasMore && (
        <div className="flex w-full justify-center mt-4">
          <Button variant="secondary" className="w-fit" onClick={getMoreBooks}>
            Mostrar más
          </Button>
        </div>
      )}
    </section>
  )
}
