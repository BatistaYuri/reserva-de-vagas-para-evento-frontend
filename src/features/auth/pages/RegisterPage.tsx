import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { Card } from '../../../components/Card'
import { ApiError, NetworkError } from '../../../lib/api-client'
import { register } from '../api/auth-api'
import { RegisterForm } from '../components/RegisterForm'
import type { RegisterInput } from '../types/auth'

function getErrorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return 'Não foi possível conectar à API.'
  }

  if (error instanceof ApiError && error.status === 400) {
    return 'Revise os dados informados.'
  }

  if (error instanceof ApiError && error.status === 409) {
    return 'Já existe uma conta com este e-mail.'
  }

  if (error instanceof ApiError && error.status >= 500) {
    return 'Ocorreu um erro inesperado. Tente novamente.'
  }

  return 'Não foi possível criar a conta. Tente novamente.'
}

export function RegisterPage() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  async function handleSubmit(input: RegisterInput) {
    if (isSubmitting) {
      return
    }

    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      await register(input)
      navigate('/login', {
        replace: true,
        state: {
          email: input.email,
          registrationSucceeded: true,
        },
      })
    } catch (error) {
      setErrorMessage(getErrorMessage(error))
      setIsSubmitting(false)
    }
  }

  return (
    <section className="auth-page" aria-labelledby="register-title">
      <Card className="auth-panel">
        <h1 id="register-title">Criar conta</h1>
        <RegisterForm
          errorMessage={errorMessage}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
        />
        <p className="auth-alternative">
          Já possui uma conta? <Link to="/login">Entrar</Link>
        </p>
      </Card>
    </section>
  )
}
