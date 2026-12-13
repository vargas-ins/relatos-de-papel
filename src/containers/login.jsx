import { Navigate, useLocation } from 'react-router'
import { LoginForm } from '../components/login-form/login-form'
import { LOGIN_PATH, PROFILE_PATH } from '../constants/paths'
import { useAuth } from '../hooks/use-auth'
import { PageAccentTitle } from '../ui/titles/page-accent-title'

const getRedirectPath = (from) => {
  if (!from?.pathname || from.pathname === LOGIN_PATH) return PROFILE_PATH
  return `${from.pathname}${from.search ?? ''}${from.hash ?? ''}`
}

export const LoginPage = () => {
  const { isAuthenticated } = useAuth()
  const { state } = useLocation()

  if (isAuthenticated)
    return <Navigate to={getRedirectPath(state?.from)} replace />

  return (
    <section className="mx-auto flex w-full max-w-md flex-col gap-2">
      <PageAccentTitle>Acceso</PageAccentTitle>
      <h1>Inicia sesión</h1>
      <p className="font-sans text-lg text-ink-600">
        Entra para ver tu perfil, tus pedidos y finalizar tus compras.
      </p>
      <div className="mt-6 rounded-lg border border-border-card bg-paper-200 p-8">
        <LoginForm />
      </div>
    </section>
  )
}
