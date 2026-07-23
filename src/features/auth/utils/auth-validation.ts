const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function getEmailError(email: string): string | undefined {
  if (!email) {
    return 'Informe seu e-mail.'
  }

  if (email.length > 320) {
    return 'O e-mail deve ter no máximo 320 caracteres.'
  }

  if (!EMAIL_PATTERN.test(email)) {
    return 'Informe um e-mail válido.'
  }

  return undefined
}
