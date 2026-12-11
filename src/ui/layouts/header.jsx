import { FaBook } from 'react-icons/fa'
import { Link, useLocation } from 'react-router'
import { CATALOG_PATH } from '../../constants/paths'
import { useCommonPaths } from '../../hooks/use-common-paths'
import { Button } from '../button/button'
import { SearchBar } from '../search-bar/search-bar'

const HeaderContent = () => {
  const { pathname } = useLocation()
  const { goToCatalog } = useCommonPaths()

  if (pathname === '/')
    return (
      <div className="flex gap-3">
        <Button variant="tertiary" onClick={goToCatalog}>
          Catálogo
        </Button>
        <Button>Iniciar sesión</Button>
      </div>
    )

  if (pathname === CATALOG_PATH)
    return (
      <>
        <SearchBar className="hidden md:inline-flex" />
        <Button variant="tertiary" onClick={goToCatalog}>
          <FaBook size={16} />
          Catálogo
        </Button>
      </>
    )

  return null
}

export const Header = () => {
  return (
    <div className="flex w-full h-20 px-15 xl:px-30 bg-paper-50 border-b border-border-card-hover items-center justify-between">
      <Link to="/">
        <h3 className="min-w-52.5 font-display text-ink-900">
          Relatos de Papel
        </h3>
      </Link>
      <HeaderContent />
    </div>
  )
}
