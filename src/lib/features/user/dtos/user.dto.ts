export interface UserCreateRequest {
  name: string
  telp_number?: string
  email: string
  password: string
  image?: File | null
}

export interface UserResponse {
  id: string
  name: string
  email: string
  telp_number: string
  role: string
  image_url: string
  is_verified: boolean
}
