import type { ApiUser } from './auth'
import type { User } from './user'

// Tin nhắn cuối hiển thị ở dòng xem trước của hội thoại
export interface ConversationPreview {
  senderId: string
  text: string
  createdAt: string
}

// Một cuộc trò chuyện 1-1, id của hội thoại chính là peer.id
export interface Conversation {
  peer: User
  lastMessage: ConversationPreview
  unreadCount: number
}

// Người trong hội thoại do server trả về, chỉ gồm các trường được populate
export type ApiChatUser = Pick<ApiUser, '_id' | 'username' | 'avatar' | 'status'>

// Một dòng của GET /messages/recent: tin nhắn cuối kèm số tin chưa đọc
export interface ApiRecentChat {
  _id?: string
  senderId: ApiChatUser
  receiverId: ApiChatUser
  type: 'text' | 'image' | 'file' | 'audio' | 'call'
  content: string | null
  files?: unknown[]
  callData?: { isVideo: boolean; status: 'missed' | 'ended' }
  isRevoked?: boolean
  createdAt: string
  unreadCount: number
}

// Sự kiện updateChatList: tin cuối mới của hội thoại với partnerId và số tin chưa đọc do server đếm
export interface ApiChatListUpdate {
  partnerId: string
  lastMessage: Omit<ApiRecentChat, 'unreadCount'>
  unreadCount: number
}
