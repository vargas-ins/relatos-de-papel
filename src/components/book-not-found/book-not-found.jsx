import { FaBookDead } from 'react-icons/fa'
import { useCommonPaths } from '../../hooks/use-common-paths'
import { Button } from '../../ui/button/button'

export const BookNotFound = ({
  message = 'Puede que el enlace esté mal escrito o que el libro ya no forme parte del catálogo.',
}) => {
  const { goToCatalog } = useCommonPaths()

  return (
    <section className="mx-auto mt-10 flex max-w-lg flex-col items-center gap-4 rounded-card border border-border-card bg-paper-200 p-10 text-center">
      <FaBookDead size={40} className="text-accent-soft" aria-hidden="true" />
      <h1 className="text-h3">No encontramos ese libro</h1>
      <p className="text-ink-600">{message}</p>
      <Button variant="secondary" onClick={goToCatalog}>
        Volver al catálogo
      </Button>
    </section>
  )
}
