import type { User } from '../models/auth.model'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const mapUser = (apiUser: any): User => ({
  id: apiUser.id,
  name: apiUser.name,
  email: apiUser.email,
  role: apiUser.role,
  imageUrl: apiUser.image_url,
  isVerified: apiUser.is_verified
})