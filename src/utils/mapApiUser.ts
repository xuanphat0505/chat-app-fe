import type { ApiStatus, ApiUser } from '@/types/auth'
import type { User, UserStatus } from '@/types/user'

// Đổi trạng thái của server sang trạng thái hiển thị của giao diện
const STATUS_MAP: Record<ApiStatus, UserStatus> = {
  available: 'online',
  busy: 'away',
  invisible: 'invisible',
  offline: 'offline',
}

// Trạng thái người dùng được phép tự chọn, ứng với giá trị gửi lên server
const SELECTABLE_API_STATUS: Partial<Record<UserStatus, ApiStatus>> = {
  online: 'available',
  away: 'busy',
  invisible: 'invisible',
}

// Đổi trạng thái giao diện sang giá trị gửi lên server, trả về undefined nếu không được tự chọn
export function toApiStatus(status: UserStatus): ApiStatus | undefined {
  return SELECTABLE_API_STATUS[status]
}

// Chuyển người dùng từ API sang kiểu User dùng trong giao diện
export function mapApiUser(apiUser: Pick<ApiUser, '_id' | 'username' | 'avatar' | 'status'>): User {
  return {
    id: apiUser._id,
    name: apiUser.username,
    avatarUrl: apiUser.avatar,
    status: apiUser.status ? STATUS_MAP[apiUser.status] : 'online',
  }
}
