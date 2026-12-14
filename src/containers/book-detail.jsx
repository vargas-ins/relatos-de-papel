import { useEffect } from 'react'
import { FaArrowLeft } from 'react-icons/fa'
import { useParams } from 'react-router'
import { AddToCartPanel } from '../components/add-to-cart-panel/add-to-cart-panel'
import { BookBreadcrumb } from '../components/book-breadcrumb/book-breadcrumb'
import { BookCover } from '../components/book-cover/book-cover'
import { BookDetailSkeleton } from '../components/book-detail-skeleton/book-detail-skeleton'
import { BookNotFound } from '../components/book-not-found/book-not-found'
import { BookRating } from '../components/book-rating/book-rating'
import { BookSpecs } from '../components/book-specs/book-specs'
import { BOOK_STATUS, useBook } from '../hooks/use-book'
import { useCommonPaths } from '../hooks/use-common-paths'
import { useDocumentTitle } from '../hooks/use-document-title'
import { Button } from '../ui/button/button'
import { PageAccentTitle } from '../ui/titles/page-accent-title'

export const BookDetail = () => {
  const { id } = useParams()
  const { status, book } = useBook(id)
  const { goToCatalog } = useCommonPaths()

  useDocumentTitle(book?.title)

  // Al entrar a otro libro, la ficha se muestra desde arriba.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [id])

  if (status === BOOK_STATUS.notFound) return <BookNotFound />
  if (status === BOOK_STATUS.error)
    return (
      <BookNotFound message="Ocurrió un problema al cargar el libro. Inténtalo de nuevo en unos segundos." />
    )

  return (
    <article className="flex w-full flex-col">
      <BookBreadcrumb title={book?.title} />

      {status === BOOK_STATUS.loading ? (
        <BookDetailSkeleton />
      ) : (
        <>
          <div className="mt-8 flex flex-col gap-10 md:flex-row lg:gap-16">
            <BookCover {...book} />

            <div className="flex min-w-0 flex-1 flex-col gap-6">
              <header className="flex flex-col gap-3">
                <PageAccentTitle>{book.genre}</PageAccentTitle>
                <h1 className="text-balance">{book.title}</h1>
                <p className="font-reading text-body-lg text-ink-600">
                  de <span className="text-ink-900">{book.author}</span>
                  {book.year && ` · ${book.year}`}
                </p>
                <BookRating rating={book.rating} />
              </header>

              <section aria-labelledby="book-synopsis-title">
                <h2 id="book-synopsis-title" className="sr-only">
                  Sinopsis
                </h2>
                <p className="max-w-[65ch] border-l-4 border-terracotta-400 pl-4 font-reading text-reading text-ink-900">
                  {book.synopsis}
                </p>
              </section>

              {/* key: reinicia la cantidad seleccionada al cambiar de libro. */}
              <AddToCartPanel key={book.id} book={book} />

              <BookSpecs book={book} />
            </div>
          </div>

          <div className="mt-12">
            <Button variant="secondary" onClick={goToCatalog}>
              <FaArrowLeft size={14} aria-hidden="true" />
              Volver al catálogo
            </Button>
          </div>
        </>
      )}
    </article>
  )
}
