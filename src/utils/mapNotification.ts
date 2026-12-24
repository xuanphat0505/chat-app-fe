import type { ApiNotification, AppNotification } from '@/types/notification'

const UNKNOWN_SENDER = 'Hệ thống'

// Chuyển thông báo từ API sang kiểu dùng trong giao diện
export function mapNotification(api: ApiNotification): AppNotification {
  return {
    id: api._id,
    type: api.type,
    senderName: api.sender?.username ?? UNKNOWN_SENDER,
    senderAvatarUrl: api.sender?.avatar,
    title: api.title,
    content: api.content,
    isRead: api.isRead,
    isVideo: Boolean(api.isVideo),
    createdAt: api.createdAt,
  }
}
