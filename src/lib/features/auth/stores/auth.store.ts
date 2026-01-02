import { derived, writable } from 'svelte/store'
import type { User } from '$lib/features/user/models/user.model'

export const authUser = writable<User | null>(null)

export const isAuthenticated = derived(
  authUser,
  ($user) => !!$user
)
