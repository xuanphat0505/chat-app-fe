import type { ApiUser } from '@/types/auth'
import type { UserProfile } from '@/types/profile'
import { mapApiUser } from './mapApiUser'

// Chuyển người dùng từ API sang hồ sơ đầy đủ dùng ở panel Profile
export function mapApiProfile(apiUser: ApiUser): UserProfile {
  return { ...mapApiUser(apiUser), email: apiUser.email, code: apiUser.code, location: apiUser.location, slogan: apiUser.slogan }
}
