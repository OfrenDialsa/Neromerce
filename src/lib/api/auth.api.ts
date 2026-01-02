import { apiFetch } from '../shared/http/http'
import type { User } from '$lib/features/user/models/user.model'

export function login(email: string, password: string) {
  return apiFetch<User>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  })
}

export function logout() {
  return apiFetch<void>('/auth/logout', { method: 'POST' })
}

export function getSession() {
  return apiFetch<User | null>('/auth/me')
}
