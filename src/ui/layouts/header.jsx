import { FaBook } from 'react-icons/fa'
import { Link, useLocation } from 'react-router'
import { CATALOG_PATH } from '../../constants/paths'
import { useCommonPaths } from '../../hooks/use-common-paths'
import { Button } from '../button/button'

const HeaderContent = () => {
  const { pathname } = useLocation()
  const { goToCatalog } = useCommonPaths()

  if (pathname === '/')
    return (
      <>
        <Button variant="tertiary" onClick={goToCatalog}>
          Catálogo
        </Button>
        <Button>Iniciar sesión</Button>
      </>
    )

  if (pathname === CATALOG_PATH)
    return (
      <Button variant="tertiary" onClick={goToCatalog}>
        <FaBook size={16} />
        Catálogo
      </Button>
    )

  return null
}

export const Header = () => {
  return (
    <div className="flex w-full h-20 px-10 lg:px-30 bg-paper-50 border-b border-border-card-hover items-center justify-between">
      <Link to="/">
        <h3 className="font-display text-ink-900">Relatos de Papel</h3>
      </Link>
      <div className="flex flex-row gap-2">
        <HeaderContent />
      </div>
    </div>
  )
}
