import { Link, useParams } from 'react-router'
import { CATALOG_PATH } from '../../constants/paths'
import { coverDataURI } from '../../helpers/cover-generator'
import { formatPrice } from '../../helpers/format-price'
import { useCart } from '../../hooks/use-cart'
import { BOOK_LIST } from '../../mocks/book-list'
import { Button } from '../../ui/button/button'
import { PageAccentTitle } from '../../ui/titles/page-accent-title'

export const BookPlaceholder = () => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const book = BOOK_LIST.find((entry) => entry.id === id)

  if (!book)
    return (
      <section className="flex flex-col gap-3">
        <h1>No encontramos ese libro</h1>
        <Link to={CATALOG_PATH} className="text-accent-medium underline">
          Volver al catálogo
        </Link>
      </section>
    )

  const { title, author, price, color, variant } = book

  return (
    <section className="flex flex-col gap-8 md:flex-row">
      <img
        src={coverDataURI({ title, author, color, variant })}
        alt={`Portada de ${title}`}
        width="240"
        height="360"
        className="h-auto w-60 rounded-lg border border-border-card"
      />
      <div className="flex flex-col items-start gap-3">
        <PageAccentTitle>Vista de libro · provisional</PageAccentTitle>
        <h1>{title}</h1>
        <p className="font-sans text-lg text-ink-600">{author}</p>
        <p className="font-semibold text-accent-strong">{formatPrice(price)}</p>
        <Button onClick={() => addToCart(book)}>Añadir al carrito</Button>
      </div>
    </section>
  )
}
