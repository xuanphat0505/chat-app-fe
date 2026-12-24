export type NotificationType = 'friend_request' | 'missed_call' | 'system'

// Thông báo do server trả về
export interface ApiNotification {
  _id: string
  type: NotificationType
  sender?: { _id: string; username: string; avatar?: string } | null
  title?: string
  content?: string
  isRead: boolean
  isVideo?: boolean
  createdAt: string
}

// Thông báo dùng trong giao diện
export interface AppNotification {
  id: string
  type: NotificationType
  senderName: string
  senderAvatarUrl?: string
  title?: string
  content?: string
  isRead: boolean
  isVideo: boolean
  createdAt: string
}
