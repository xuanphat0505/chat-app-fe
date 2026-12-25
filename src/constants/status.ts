import type { UserStatus } from '@/types/user'

// Chữ mô tả trạng thái hiện diện của một người
export const STATUS_TEXT: Record<UserStatus, string> = {
  online: 'Đang hoạt động',
  away: 'Vắng mặt',
  invisible: 'Ngoại tuyến',
  offline: 'Ngoại tuyến',
}
