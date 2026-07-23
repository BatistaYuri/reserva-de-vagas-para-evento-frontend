import { useState, type FormEvent } from 'react'

import type { RegisterInput } from '../types/auth'

type RegisterFormProps = {
  errorMessage: string | null
  isSubmitting: boolean
  onSubmit: (input: RegisterInput) => Promise<void>
}

type FieldErrors = Partial<Record<keyof RegisterInput, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(input: RegisterInput): FieldErrors {
  const errors: FieldErrors = {}

  if (!input.name) {
    errors.name = 'Informe seu nome.'
  } else if (input.name.length > 150) {
    errors.name = 'O nome deve ter no máximo 150 caracteres.'
  }

  if (!input.email) {
    errors.email = 'Informe seu e-mail.'
  } else if (input.email.length > 320) {
    errors.email = 'O e-mail deve ter no máximo 320 caracteres.'
  } else if (!EMAIL_PATTERN.test(input.email)) {
    errors.email = 'Informe um e-mail válido.'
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
      {errorMessage && (
        <p className="form-message form-message--error" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="form-field">
        <label htmlFor="name">Nome</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={150}
          aria-describedby={fieldErrors.name ? 'name-error' : undefined}
          aria-invalid={Boolean(fieldErrors.name)}
          disabled={isSubmitting}
        />
        {fieldErrors.name && (
          <span id="name-error" className="field-error">
            {fieldErrors.name}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={320}
          aria-describedby={fieldErrors.email ? 'email-error' : undefined}
          aria-invalid={Boolean(fieldErrors.email)}
          disabled={isSubmitting}
        />
        {fieldErrors.email && (
          <span id="email-error" className="field-error">
            {fieldErrors.email}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="password">Senha</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={64}
          aria-describedby={fieldErrors.password ? 'password-error' : 'password-hint'}
          aria-invalid={Boolean(fieldErrors.password)}
          disabled={isSubmitting}
        />
        {fieldErrors.password ? (
          <span id="password-error" className="field-error">
            {fieldErrors.password}
          </span>
        ) : (
          <span id="password-hint" className="field-hint">
            Use entre 8 e 64 caracteres.
          </span>
        )}
      </div>

      <button className="button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Criando conta...' : 'Criar conta'}
      </button>
    </form>
  )
}
