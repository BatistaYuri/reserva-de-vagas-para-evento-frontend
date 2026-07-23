import { useState, type FormEvent } from 'react'

import { FormError } from '../../../components/FormError'
import { FormField } from '../../../components/FormField'
import type { LoginInput } from '../types/auth'
import { getEmailError } from '../utils/auth-validation'

type LoginFormProps = {
  errorMessage: string | null
  initialEmail?: string
  isSubmitting: boolean
  onSubmit: (input: LoginInput) => Promise<void>
}

type FieldErrors = Partial<Record<keyof LoginInput, string>>

function validate(input: LoginInput): FieldErrors {
  const errors: FieldErrors = {}
  const emailError = getEmailError(input.email)

  if (emailError) {
    errors.email = emailError
  }

  if (!input.password) {
    errors.password = 'Informe sua senha.'
  } else if (input.password.length > 64) {
    errors.password = 'A senha deve ter no máximo 64 caracteres.'
  }

  return errors
}

export function LoginForm({ errorMessage, initialEmail, isSubmitting, onSubmit }: LoginFormProps) {
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const input: LoginInput = {
      email: String(formData.get('email') ?? '').trim(),
      password: String(formData.get('password') ?? ''),
    }
    const validationErrors = validate(input)

    setFieldErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    await onSubmit(input)
  }

  return (
    <form className="auth-form" noValidate onSubmit={handleSubmit}>
      <FormError message={errorMessage} />
      <FormField
        id="login-email"
        name="email"
        type="email"
        label="E-mail"
        autoComplete="email"
        defaultValue={initialEmail}
        maxLength={320}
        error={fieldErrors.email}
        disabled={isSubmitting}
      />
      <FormField
        id="login-password"
        name="password"
        type="password"
        label="Senha"
        autoComplete="current-password"
        maxLength={64}
        error={fieldErrors.password}
        disabled={isSubmitting}
      />
      <button className="button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Entrando...' : 'Entrar'}
      </button>
    </form>
  )
}
