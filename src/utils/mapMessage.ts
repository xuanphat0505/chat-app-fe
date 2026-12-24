import type { ApiMessage, Message, MessageReaction } from '@/types/message'

// Chuyển danh sách cảm xúc từ API sang kiểu giao diện
export function mapReactions(emoji: ApiMessage['emoji']): MessageReaction[] {
  return (emoji ?? []).map((item) => ({ icon: item.icon, userId: item.userId._id }))
}

// Chuyển tin nhắn từ API sang kiểu dùng trong giao diện, các trường server không gửi được gán giá trị mặc định
export function mapMessage(apiMessage: ApiMessage): Message {
  return {
    id: apiMessage._id,
    senderId: apiMessage.senderId._id,
    kind: apiMessage.type,
    text: apiMessage.content ?? undefined,
    files: (apiMessage.files ?? []).map((file) => ({ url: file.fileUrl, name: file.originalName, sizeMB: file.sizeMB, kind: file.type })),
    call: apiMessage.callData && { isVideo: apiMessage.callData.isVideo, status: apiMessage.callData.status, durationSec: apiMessage.callData.duration },
    createdAt: apiMessage.createdAt,
    isRead: apiMessage.isRead ?? false,
    isRevoked: apiMessage.isRevoked ?? false,
    isPinned: apiMessage.isPinned ?? false,
    reactions: mapReactions(apiMessage.emoji),
  }
}
