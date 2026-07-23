import { apiRequest } from '../../../lib/api-client'
import type {
  LoginInput,
  LoginResponse,
  RegisterInput,
  User,
} from '../types/auth'

export function login(input: LoginInput): Promise<LoginResponse> {
  return apiRequest<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export function register(input: RegisterInput): Promise<User> {
  return apiRequest<User>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}
