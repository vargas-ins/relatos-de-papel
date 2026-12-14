import { FaChevronRight } from 'react-icons/fa'
import { Link } from 'react-router'
import { CATALOG_PATH } from '../../constants/paths'

export const BookBreadcrumb = ({ title }) => (
  <nav aria-label="Ruta de navegación">
    <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-600">
      <li>
        <Link to="/" className="hover:text-terracotta-600 hover:underline">
          Inicio
        </Link>
      </li>
      <li aria-hidden="true">
        <FaChevronRight size={10} />
      </li>
      <li>
        <Link
          to={CATALOG_PATH}
          className="hover:text-terracotta-600 hover:underline"
        >
          Catálogo
        </Link>
      </li>
      {title && (
        <>
          <li aria-hidden="true">
            <FaChevronRight size={10} />
          </li>
          <li aria-current="page" className="max-w-80 truncate text-ink-900">
            {title}
          </li>
        </>
      )}
    </ol>
  </nav>
)
