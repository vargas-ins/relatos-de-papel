import { useState } from 'react'
import { useAuth } from '../../hooks/use-auth'
import { DEMO_CREDENTIALS } from '../../mocks/users'
import { Button } from '../../ui/button/button'
import { TextField } from '../../ui/text-field/text-field'

const EMPTY_VALUES = { identifier: '', password: '' }
const CREDENTIALS_ERROR =
  'El correo, usuario o contraseña no son correctos. Revisa tus datos e inténtalo de nuevo.'

const validate = ({ identifier, password }) => {
  const errors = {}
  if (!identifier.trim()) errors.identifier = 'Ingresa tu correo o usuario.'
  if (!password) errors.password = 'Ingresa tu contraseña.'
  return errors
}

export const LoginForm = () => {
  const { login } = useAuth()
  const [values, setValues] = useState(EMPTY_VALUES)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setSubmitError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const foundErrors = validate(values)
    setErrors(foundErrors)
    if (Object.keys(foundErrors).length > 0) return

    setIsSubmitting(true)
    setSubmitError('')
    try {
      await login(values.identifier, values.password)
    } catch {
      setSubmitError(CREDENTIALS_ERROR)
      setIsSubmitting(false)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <TextField
        id="login-identifier"
        name="identifier"
        label="Correo o usuario"
        type="text"
        autoComplete="username"
        placeholder="tucorreo@ejemplo.com"
        value={values.identifier}
        onChange={handleChange}
        error={errors.identifier}
      />
      <TextField
        id="login-password"
        name="password"
        label="Contraseña"
        type="password"
        autoComplete="current-password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
      />
      {submitError && (
        <p
          role="alert"
          className="rounded-lg border border-terracotta-600 bg-paper-50 px-4 py-3 text-sm text-accent-strong"
        >
          {submitError}
        </p>
      )}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600 [&>span]:justify-center"
      >
        {isSubmitting ? 'Verificando…' : 'Iniciar sesión'}
      </Button>
      <p className="text-sm text-ink-600">
        Cuenta de prueba: <strong>{DEMO_CREDENTIALS.identifier}</strong> ·{' '}
        <strong>{DEMO_CREDENTIALS.password}</strong>
      </p>
    </form>
  )
}
