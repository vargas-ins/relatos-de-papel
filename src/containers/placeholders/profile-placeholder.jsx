import { useNavigate } from 'react-router'
import { useAuth } from '../../hooks/use-auth'
import { Button } from '../../ui/button/button'
import { PageAccentTitle } from '../../ui/titles/page-accent-title'

export const ProfilePlaceholder = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/', { replace: true })
    logout()
  }

  return (
    <section className="flex flex-col items-start gap-3">
      <PageAccentTitle>Perfil · provisional</PageAccentTitle>
      <img
        src={user.avatar}
        alt={`Avatar de ${user.name}`}
        width="80"
        height="80"
        className="size-20 rounded-full"
      />
      <h1>Hola, {user.name}</h1>
      <p className="font-sans text-lg text-ink-600">{user.email}</p>
      <p className="font-sans text-ink-600">
        {user.orders.length} pedidos en tu historial.
      </p>
      <Button variant="secondary" onClick={handleLogout}>
        Cerrar sesión
      </Button>
    </section>
  )
}
