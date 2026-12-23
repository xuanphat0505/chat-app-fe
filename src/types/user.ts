// Trạng thái hiện diện của người dùng
export type UserStatus = 'online' | 'away' | 'invisible' | 'offline'

// Thông tin người dùng hiển thị trên giao diện
export interface User {
  id: string
  name: string
  avatarUrl?: string
  status: UserStatus
}
