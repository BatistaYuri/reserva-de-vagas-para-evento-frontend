import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { Card } from '../../../components/Card'
import { ApiError, NetworkError } from '../../../lib/api-client'
import { login as loginRequest } from '../api/auth-api'
import { LoginForm } from '../components/LoginForm'
import { useAuth } from '../context/useAuth'
import type { LoginInput } from '../types/auth'
import {
  getSafeReturnTo,
  type AuthNavigationState,
} from '../utils/auth-navigation'

function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return 'Não foi possível conectar à API.'
  }

  if (error instanceof ApiError && error.status === 401) {
    return 'E-mail ou senha inválidos.'
  }

  if (error instanceof ApiError && error.status >= 500) {
    return 'Ocorreu um erro inesperado. Tente novamente.'
  }

  return 'Não foi possível entrar. Tente novamente.'
}

export function LoginPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { login } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const locationState = location.state as AuthNavigationState | null
  const initialEmail =
    typeof locationState?.email === 'string' ? locationState.email : undefined
  const registrationSucceeded =
    locationState?.registrationSucceeded === true
  const sessionExpired = locationState?.sessionExpired === true
  const returnTo = getSafeReturnTo(locationState?.returnTo)

  async function handleSubmit(input: LoginInput) {
    if (isSubmitting) {
      return
    }

    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      const response = await loginRequest(input)
      login(response.accessToken)
      navigate(returnTo ?? '/events', { replace: true })
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
      setIsSubmitting(false)
    }
  }

  return (
    <section className="auth-page" aria-labelledby="login-title">
      <Card className="auth-panel">
        <h1 id="login-title">Entrar</h1>
        {registrationSucceeded && (
          <p className="form-message form-message--success" role="status">
            Conta criada com sucesso. Agora faça login.
          </p>
        )}
        {sessionExpired && (
          <p className="form-message form-message--error" role="alert">
            Sua sessão expirou. Entre novamente.
          </p>
        )}
        <LoginForm
          errorMessage={errorMessage}
          initialEmail={initialEmail}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
        />
        <p className="auth-alternative">
          Ainda não possui uma conta? <Link to="/register">Criar conta</Link>
        </p>
      </Card>
    </section>
  )
}
