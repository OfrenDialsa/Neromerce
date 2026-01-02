import * as api from '$lib/api/auth.api'
import { authUser } from '$lib/features/auth/stores/auth.store'

export async function signIn(email: string, password: string) {
  const user = await api.login(email, password)
  authUser.set(user)
}

export async function signOut() {
  await api.logout()
  authUser.set(null)
}

export async function loadSession() {
  try {
    const user = await api.getSession()
    authUser.set(user)
  } catch {
    authUser.set(null)
  }
}
