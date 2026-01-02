import type { UserResponse } from '$lib/features/user/dtos/user.dto'
import type { User } from '$lib/features/user/models/user.model'

export function mapUserResponseToUser(
  dto: UserResponse
): User {
  return {
    id: dto.id,
    name: dto.name,
    email: dto.email,
    phone: dto.telp_number || undefined,
    role: dto.role as 'admin' | 'user',
    avatarUrl: dto.image_url || undefined,
    isVerified: dto.is_verified
  }
}
