import type { User } from './user'

// Một cuộc trò chuyện 1-1 hiển thị trong danh sách chat
export interface Conversation {
  id: string
  peer: User
  unreadCount: number
  pinned: boolean
}
