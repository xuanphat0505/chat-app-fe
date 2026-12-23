import type { User } from '@/types/user'

// Hồ sơ cá nhân của người đang đăng nhập, lấy từ server
export interface UserProfile extends User {
  email: string
  location?: string
  slogan?: string
}
