// Gom mọi hàm chuyển dữ liệu từ API sang kiểu dùng trong giao diện, để dễ tìm và dễ kiểm soát
import type { ApiStatus, ApiUser } from '@/types/auth'
import type { ApiCallRecord, CallRecord } from '@/types/call'
import type { ApiChatInfo, ChatInfo } from '@/types/chatInfo'
import type { ApiContactGroup, ApiSearchedUser, ContactGroup, SearchedUser } from '@/types/contact'
import type { ApiRecentChat, Conversation } from '@/types/conversation'
import type { ApiMessage, Message, MessageReaction } from '@/types/message'
import type { ApiNotification, AppNotification } from '@/types/notification'
import type { UserProfile } from '@/types/profile'
import type { User, UserStatus } from '@/types/user'
import { describeCall } from './formatters'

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

// Tên người gửi thông báo khi server không gửi thông tin người gửi
const UNKNOWN_SENDER = 'Hệ thống'

// Đổi trạng thái của server sang trạng thái hiển thị của giao diện
export function toUserStatus(status: ApiStatus): UserStatus {
  return STATUS_MAP[status]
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

// Chuyển chính người dùng đang đăng nhập: trạng thái lấy từ lựa chọn của mình (kể cả Ẩn) chứ không phải điều bạn bè nhìn thấy, tài khoản chưa có lựa chọn thì dùng trạng thái thường
export function mapMyUser(apiUser: Pick<ApiUser, '_id' | 'username' | 'avatar' | 'status' | 'presencePreference'>): User {
  const user = mapApiUser(apiUser)
  return apiUser.presencePreference ? { ...user, status: STATUS_MAP[apiUser.presencePreference] } : user
}

// Chuyển người dùng từ API sang hồ sơ đầy đủ dùng ở panel Profile
export function mapApiProfile(apiUser: ApiUser): UserProfile {
  return { ...mapApiUser(apiUser), email: apiUser.email, code: apiUser.code, location: apiUser.location, slogan: apiUser.slogan }
}

// Đổi một dòng lịch sử cuộc gọi sang góc nhìn của mình: người còn lại, hướng gọi, và nhỡ chỉ tính cho cuộc gọi đến chưa nghe máy
export function mapCallRecord(record: ApiCallRecord, myId: string): CallRecord {
  const isOutgoing = record.senderId._id === myId
  const other = isOutgoing ? record.receiverId : record.senderId
  const isMissedIncoming = !isOutgoing && record.callData.status === 'missed'

  return {
    id: record._id,
    peer: { id: other._id, name: other.username, avatarUrl: other.avatar },
    direction: isMissedIncoming ? 'missed' : isOutgoing ? 'outgoing' : 'incoming',
    isVideo: record.callData.isVideo,
    durationSec: record.callData.duration,
    createdAt: record.createdAt,
  }
}

// Đổi thông tin hội thoại từ API sang kiểu giao diện, tách ảnh và tệp thường
export function mapChatInfo(info: ApiChatInfo): ChatInfo {
  // Tin thoại có chỗ phát riêng trong khung chat nên không đưa vào danh sách tệp đã chia sẻ
  const shared = info.files
    .filter((file) => file.type !== 'audio')
    .map((file, index) => ({
      isImage: file.type === 'image',
      file: { key: `${file.messageId}-${index}`, url: file.fileUrl, name: file.originalName, sizeMB: file.sizeMB },
    }))
  return {
    isBlockedByReceiver: info.isBlockedByReceiver,
    images: shared.filter((item) => item.isImage).map((item) => item.file),
    files: shared.filter((item) => !item.isImage).map((item) => item.file),
  }
}

// Chuyển một người trong kết quả tìm kiếm từ API sang kiểu dùng trong giao diện
export function mapSearchedUser(user: ApiSearchedUser): SearchedUser {
  return { id: user._id, name: user.username, avatarUrl: user.avatar, isFriend: user.isFriend, isPending: user.isPending }
}

// Chuyển danh sách nhóm liên hệ từ API sang kiểu dùng trong giao diện
export function mapContactGroups(apiGroups: ApiContactGroup[]): ContactGroup[] {
  return apiGroups.map((group) => ({
    letter: group.contactLetter,
    contacts: group.contactList.map((contact) => ({ id: contact._id, name: contact.username, avatarUrl: contact.avatar })),
  }))
}

// Tạo dòng xem trước theo loại tin nhắn, tin của mình có thêm tiền tố "Bạn: "
export function buildPreviewText(chat: Pick<ApiRecentChat, 'content' | 'type' | 'isRevoked' | 'callData'>, isMine: boolean): string {
  let text = chat.content ?? ''
  if (chat.isRevoked) text = 'Tin nhắn đã thu hồi'
  else if (chat.type === 'image') text = '[Hình ảnh]'
  else if (chat.type === 'file') text = '[Tệp đính kèm]'
  else if (chat.type === 'audio') text = '[Tin nhắn thoại]'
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
    files: (apiMessage.files ?? []).map((file) => ({ url: file.fileUrl, name: file.originalName, sizeMB: file.sizeMB, kind: file.type, durationSec: file.durationSec, waveform: file.waveform })),
    call: apiMessage.callData && { isVideo: apiMessage.callData.isVideo, status: apiMessage.callData.status, durationSec: apiMessage.callData.duration },
    createdAt: apiMessage.createdAt,
    isRead: apiMessage.isRead ?? false,
    isRevoked: apiMessage.isRevoked ?? false,
    isPinned: apiMessage.isPinned ?? false,
    reactions: mapReactions(apiMessage.emoji),
  }
}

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
