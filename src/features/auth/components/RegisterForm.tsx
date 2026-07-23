import { useState, type FormEvent } from 'react'

import { FormError } from '../../../components/FormError'
import { FormField } from '../../../components/FormField'
import type { RegisterInput } from '../types/auth'
import { getEmailError } from '../utils/auth-validation'

type RegisterFormProps = {
  errorMessage: string | null
  isSubmitting: boolean
  onSubmit: (input: RegisterInput) => Promise<void>
}

type FieldErrors = Partial<Record<keyof RegisterInput, string>>

function validate(input: RegisterInput): FieldErrors {
  const errors: FieldErrors = {}
  const emailError = getEmailError(input.email)

  if (!input.name) {
    errors.name = 'Informe seu nome.'
  } else if (input.name.length > 150) {
    errors.name = 'O nome deve ter no máximo 150 caracteres.'
  }

  if (emailError) {
    errors.email = emailError
  }

  if (!input.password) {
    errors.password = 'Informe uma senha.'
  } else if (input.password.length < 8 || input.password.length > 64) {
    errors.password = 'A senha deve ter entre 8 e 64 caracteres.'
  }

  return errors
}

export function RegisterForm({errorMessage, isSubmitting, onSubmit}: RegisterFormProps) {
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const input: RegisterInput = {
      name: String(formData.get('name') ?? '').trim(),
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
        id="register-name"
        name="name"
        type="text"
        label="Nome"
        autoComplete="name"
        maxLength={150}
        error={fieldErrors.name}
        disabled={isSubmitting}
      />
      <FormField
        id="register-email"
        name="email"
        type="email"
        label="E-mail"
        autoComplete="email"
        maxLength={320}
        error={fieldErrors.email}
        disabled={isSubmitting}
      />
      <FormField
        id="register-password"
        name="password"
        type="password"
        label="Senha"
        autoComplete="new-password"
        minLength={8}
        maxLength={64}
        error={fieldErrors.password}
        hint="Use entre 8 e 64 caracteres."
        disabled={isSubmitting}
      />
      <button className="button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Criando conta...' : 'Criar conta'}
      </button>
    </form>
  )
}
