import type { ApiUser } from '@/types/auth'
import type { User, UserStatus } from '@/types/user'

// Đổi trạng thái của server sang trạng thái hiển thị của giao diện
const STATUS_MAP: Record<NonNullable<ApiUser['status']>, UserStatus> = {
  available: 'online',
  busy: 'away',
  invisible: 'offline',
  offline: 'offline',
}

// Chuyển người dùng từ API sang kiểu User dùng trong giao diện
export function mapApiUser(apiUser: ApiUser): User {
  return {
    id: apiUser._id,
    name: apiUser.username,
    avatarUrl: apiUser.avatar,
    status: apiUser.status ? STATUS_MAP[apiUser.status] : 'online',
  }
}
