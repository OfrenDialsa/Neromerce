import { redirect } from '@sveltejs/kit'
import { get } from 'svelte/store'
import { authUser } from '../stores/auth.store'

export const requireAuth = () => {
  if (!get(authUser)) {
    throw redirect(302, '/login')
  }
}
