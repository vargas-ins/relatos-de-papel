import { FaBook, FaHome, FaRegUser } from 'react-icons/fa'
import { IoMenu } from 'react-icons/io5'
import { Link, useLocation } from 'react-router'
import { CartButton } from '../../components/cart-button/cart-button'
import { CartDrawer } from '../../components/cart-drawer/cart-drawer'
import { CATALOG_PATH, PROFILE_PATH } from '../../constants/paths'
import { useCommonPaths } from '../../hooks/use-common-paths'
import { Button } from '../button/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../menu/menu'
import { SearchBar } from '../search-bar/search-bar'

const HeaderContent = () => {
  const { pathname } = useLocation()
  const { goToHome, goToCatalog, goToLogin, goToProfile } = useCommonPaths()

  if (pathname === '/')
    return (
      <div className="flex gap-3">
        <Button variant="tertiary" onClick={goToCatalog}>
          Catálogo
        </Button>
        <Button onClick={goToLogin}>Iniciar sesión</Button>
      </div>
    )

  if (pathname === CATALOG_PATH)
    return (
      <div className="flex gap-3 w-full justify-end">
        <SearchBar className="hidden md:inline-flex" />

        <div className="hidden lg:block">
          <Button variant="tertiary" onClick={goToHome}>
            <FaHome size={16} />
            Inicio
          </Button>
        </div>

        <div className="hidden lg:block">
          <Button
            variant="tertiary"
            className="whitespace-nowrap"
            onClick={goToProfile}
          >
            <FaRegUser size={16} />
            Mi perfil
          </Button>
        </div>

        <DropdownMenu className="block lg:hidden">
          <DropdownMenuTrigger className="border rounded-lg border-border-card-hover p-3">
            <IoMenu size={16} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={goToHome}>
              <FaHome size={16} />
              Inicio
            </DropdownMenuItem>

            <DropdownMenuItem onSelect={goToProfile}>
              <FaRegUser size={16} />
              Mi perfil
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    )

  if (pathname === PROFILE_PATH)
    return (
      <div className="flex gap-3 w-full justify-end">
        <div className="hidden lg:block">
          <Button variant="tertiary" onClick={goToCatalog}>
            <FaBook size={16} />
            Catálogo
          </Button>
        </div>

        <div className="hidden lg:block">
          <Button
            variant="tertiary"
            className="whitespace-nowrap bg-paper-200"
            onClick={goToProfile}
          >
            <FaRegUser size={16} />
            Mi perfil
          </Button>
        </div>

        <DropdownMenu className="block lg:hidden">
          <DropdownMenuTrigger className="border rounded-lg border-border-card-hover p-3">
            <IoMenu size={16} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={goToCatalog}>
              <FaBook size={16} />
              Catálogo
            </DropdownMenuItem>

            <DropdownMenuItem onSelect={goToProfile}>
              <FaRegUser size={16} />
              Mi perfil
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    )
  return null
}

export const Header = () => {
  return (
    <>
      <div className="flex w-full h-20 px-4 md:px-15 xl:px-30 gap-3 bg-paper-50 border-b border-border-card-hover items-center justify-between">
        <Link to="/">
          <h3 className="whitespace-nowrap md:min-w-55 font-display text-ink-900">
            Relatos de Papel
          </h3>
        </Link>
        <HeaderContent />
        <CartButton />
      </div>
      <CartDrawer />
    </>
  )
}
