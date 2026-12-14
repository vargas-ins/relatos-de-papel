import { FaBook, FaLock, FaTruck } from 'react-icons/fa'
import landing from '../assets/landing-collage.png'
import { BookItem } from '../components/book-item/book-item'
import { InfoCard } from '../components/info-card/info-card'
import { useCommonPaths } from '../hooks/use-common-paths'
import { BOOK_LIST } from '../mocks/book-list'
import { Button } from '../ui/button/button'
import { PageAccentTitle } from '../ui/titles/page-accent-title'

export const Landing = () => {
  const { goToCatalog, goToLogin } = useCommonPaths()

  return (
    <>
      <section className="flex flex-col lg:flex-row w-full justify-between">
        <div>
          <span className="flex flex-col gap-6">
            <PageAccentTitle>Librería virtual</PageAccentTitle>
            <h1 className="font-display w-119.5">
              Encuentra el libro que te acompañe esta temporada
            </h1>
            <p className="font-sans text-lg text-ink-600 w-129.5">
              Novela, cuento, poesía y ensayo en español. Explora el catálogo,
              guarda tus favoritos en el carrito y recibe tu pedido en casa.
            </p>
          </span>
          <div className="flex flex-row gap-3 mt-8">
            <Button variant="primary" onClick={goToCatalog}>
              Explorar el catálogo
            </Button>
            <Button variant="secondary" onClick={goToLogin}>
              Iniciar sesión
            </Button>
          </div>
        </div>
        <div className="w-full lg:w-175 h-auto mt-4 lg:mt-0">
          <img src={landing} alt="Collage de libros" />
        </div>
      </section>

      <section className="flex flex-row w-full mt-10 justify-between">
        <div className="flex flex-col">
          <h2 className="font-display text-accent-strong">
            Selección de la librería
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 mt-8 w-full overflow-x-auto gap-3">
            {BOOK_LIST.slice(0, 4).map((book) => (
              <BookItem key={book.id} {...book} />
            ))}
          </div>
        </div>
      </section>

      <section className="flex flex-col md:flex-row w-full justify-between mt-18 gap-4">
        <InfoCard
          icon={<FaBook size={20} color="#a8432b" />}
          title="Amplio catálogo"
          description="Autores latinoamericanos, de habla hispana y del resto del mundo."
        />
        <InfoCard
          icon={<FaTruck size={20} color="#a8432b" />}
          title="Envíos internacionales"
          description="Recibe tu pedido en la dirección que elijas. Sigue su estado desde tu perfil."
        />
        <InfoCard
          icon={<FaLock size={20} color="#a8432b" />}
          title="Pago seguro"
          description="Tarjeta, PSE o pago contra entrega al momento de confirmar tu compra."
        />
      </section>
    </>
  )
}
