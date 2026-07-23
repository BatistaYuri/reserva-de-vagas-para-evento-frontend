export type AuthNavigationState = {
  email?: unknown
  registrationSucceeded?: unknown
  returnTo?: unknown
  sessionExpired?: unknown
}

export function getSafeReturnTo(returnTo: unknown): string | null {
  if (
    typeof returnTo !== 'string'
    || !returnTo.startsWith('/')
    || returnTo.startsWith('//')
    || returnTo === '/login'
    || returnTo === '/register'
  ) {
    return null
  }

  return returnTo
}
