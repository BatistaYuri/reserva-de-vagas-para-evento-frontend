import { apiRequest } from '../../../lib/api-client'
import type { RegisterInput, User } from '../types/auth'

export function register(input: RegisterInput): Promise<User> {
  return apiRequest<User>('/auth/register', { method: 'POST', body: JSON.stringify(input)})
}
