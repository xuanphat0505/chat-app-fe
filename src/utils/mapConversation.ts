import type { ApiRecentChat, Conversation } from '@/types/conversation'
import { describeCall } from './describeCall'
import { mapApiUser } from './mapApiUser'

// Tạo dòng xem trước theo loại tin nhắn, tin của mình có thêm tiền tố "Bạn: "
export function buildPreviewText(chat: Pick<ApiRecentChat, 'content' | 'type' | 'isRevoked' | 'callData'>, isMine: boolean): string {
  let text = chat.content ?? ''
  if (chat.isRevoked) text = 'Tin nhắn đã thu hồi'
  else if (chat.type === 'image') text = '[Hình ảnh]'
  else if (chat.type === 'file') text = '[Tệp đính kèm]'
  else if (chat.type === 'call' && chat.callData) text = describeCall(chat.callData)
  return isMine ? `Bạn: ${text}` : text
}

// Chuyển một dòng tin nhắn cuối của server thành hội thoại, người đối diện là bên không phải mình
export function mapConversation(chat: ApiRecentChat, myId: string): Conversation {
  const isMine = chat.senderId._id === myId
  const peer = isMine ? chat.receiverId : chat.senderId
  return {
    peer: mapApiUser(peer),
    lastMessage: { senderId: chat.senderId._id, text: buildPreviewText(chat, isMine), createdAt: chat.createdAt },
    unreadCount: chat.unreadCount,
  }
}
