import { useLocation } from 'react-router'
import { Button } from '../button/button'

const HeaderContent = () => {
  const { pathname } = useLocation()

  console.log({ pathname })

  if (pathname === '/')
    return (
      <>
        <Button variant="tertiary">Catálogo</Button>
        <Button>Iniciar sesión</Button>
      </>
    )

  return null
}

export const Header = () => {
  return (
    <div className="flex w-full h-20 px-10 lg:px-30 bg-paper-50 border-b border-border-card-hover items-center justify-between">
      <h3 className="font-display text-ink-900">Relatos de Papel</h3>
      <div className="flex flex-row gap-2">
        <HeaderContent />
      </div>
    </div>
  )
}
