export interface User {
  id: string
  name: string
  email: string
  role: string
  imageUrl?: string
  isVerified: boolean
}

export interface LoginPayload {
  email: string
  password: string
}
