import type { InfiniteData, QueryClient } from '@tanstack/react-query'
import type { ApiStatus, ApiUser } from '@/types/auth'
import type { ApiChatInfo } from '@/types/chatInfo'
import type { ApiChatListUpdate, ApiChatUser, ApiRecentChat } from '@/types/conversation'
import type { Message, MessagesPage } from '@/types/message'
import { chatKeys } from './queryKeys'

type MessagesData = InfiniteData<MessagesPage, number>

// Ghi nhận mình vừa chặn hoặc bỏ chặn một người vào hồ sơ của mình trong cache, bỏ qua khi hồ sơ chưa được tải
export function setBlockedByMe(queryClient: QueryClient, userId: string, blocked: boolean) {
  queryClient.setQueryData<ApiUser>(chatKeys.me, (me) => {
    if (!me) return me
    const others = (me.blockedUsers ?? []).filter((id) => id !== userId)
    return { ...me, blockedUsers: blocked ? [...others, userId] : others }
  })
}

// Sửa danh sách tin của một trang bằng hàm biến đổi, bỏ qua khi hội thoại chưa có trong cache
function updatePages(queryClient: QueryClient, peerId: string, update: (pages: MessagesPage[]) => MessagesPage[]) {
  queryClient.setQueryData<MessagesData>(chatKeys.messages(peerId), (data) => (data ? { ...data, pages: update(data.pages) } : data))
}

// Thêm tin vào cuối trang mới nhất, nếu id đã có thì thay tin cũ
export function upsertMessage(queryClient: QueryClient, peerId: string, message: Message) {
  updatePages(queryClient, peerId, (pages) =>
    pages.map((page, index) => {
      const exists = page.messages.some((item) => item.id === message.id)
      if (exists) return { ...page, messages: page.messages.map((item) => (item.id === message.id ? message : item)) }
      return index === 0 ? { ...page, messages: [...page.messages, message] } : page
    }),
  )
}

// Thay tin tạm bằng tin server trả về
export function replaceMessage(queryClient: QueryClient, peerId: string, tempId: string, message: Message) {
  updatePages(queryClient, peerId, (pages) => pages.map((page) => ({ ...page, messages: page.messages.map((item) => (item.id === tempId ? message : item)) })))
}

// Sửa một số trường của tin theo id
export function patchMessage(queryClient: QueryClient, peerId: string, messageId: string, patch: Partial<Message>) {
  updatePages(queryClient, peerId, (pages) => pages.map((page) => ({ ...page, messages: page.messages.map((item) => (item.id === messageId ? { ...item, ...patch } : item)) })))
}

// Sửa mọi tin trong tất cả hội thoại đã cache bằng hàm biến đổi, dùng khi sự kiện chỉ có id tin mà không có id người đối diện
function updateAllMessages(queryClient: QueryClient, update: (messages: Message[]) => Message[]) {
  queryClient.setQueriesData<MessagesData>({ queryKey: ['messages'] }, (data) =>
    data ? { ...data, pages: data.pages.map((page) => ({ ...page, messages: update(page.messages) })) } : data,
  )
}

// Sửa một số trường của tin theo id, không cần biết tin thuộc hội thoại nào
export function patchMessageById(queryClient: QueryClient, messageId: string, patch: Partial<Message>) {
  updateAllMessages(queryClient, (messages) => messages.map((item) => (item.id === messageId ? { ...item, ...patch } : item)))
}

// Bỏ một tin khỏi mọi hội thoại đã cache
export function removeMessageById(queryClient: QueryClient, messageId: string) {
  updateAllMessages(queryClient, (messages) => messages.filter((item) => item.id !== messageId))
}

// Các trường đổi khi một tin bị thu hồi, khớp với việc server xóa nội dung và tệp
export const REVOKED_PATCH: Partial<Message> = { isRevoked: true, kind: 'text', text: undefined, files: [] }

// Kiểm tra một dòng tin cuối có thuộc hội thoại với partnerId hay không
function involvesPartner(chat: ApiRecentChat, partnerId: string) {
  return chat.senderId._id === partnerId || chat.receiverId._id === partnerId
}

// Sửa danh sách hội thoại trong cache, bỏ qua khi danh sách chưa được tải
function updateConversations(queryClient: QueryClient, update: (chats: ApiRecentChat[]) => ApiRecentChat[]) {
  queryClient.setQueryData<ApiRecentChat[]>(chatKeys.conversations, (chats) => (chats ? update(chats) : chats))
}

// Ghi tin cuối và số chưa đọc mới của một hội thoại (thêm nếu chưa có), rồi sắp lại theo tin mới nhất
export function setConversationLastMessage(queryClient: QueryClient, update: ApiChatListUpdate) {
  const entry: ApiRecentChat = { ...update.lastMessage, unreadCount: update.unreadCount }
  updateConversations(queryClient, (chats) => {
    const current = chats.find((chat) => involvesPartner(chat, update.partnerId))
    // Server báo thu hồi cả khi tin bị thu hồi không phải tin cuối, lúc đó giữ nguyên dòng xem trước
    if (entry.isRevoked && current?._id && current._id !== entry._id) return chats
    return [entry, ...chats.filter((chat) => !involvesPartner(chat, update.partnerId))].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  })
}

// Đặt số tin chưa đọc của hội thoại về 0
export function markConversationRead(queryClient: QueryClient, peerId: string) {
  updateConversations(queryClient, (chats) => chats.map((chat) => (involvesPartner(chat, peerId) ? { ...chat, unreadCount: 0 } : chat)))
}

// Đánh dấu mọi tin mình đã gửi trong hội thoại là đã được xem
export function markSentMessagesRead(queryClient: QueryClient, peerId: string) {
  updatePages(queryClient, peerId, (pages) => pages.map((page) => ({ ...page, messages: page.messages.map((item) => (item.senderId === peerId ? item : { ...item, isRead: true })) })))
}

// Ghi nhận người kia vừa chặn hoặc bỏ chặn mình vào thông tin hội thoại đang cache
export function setBlockedByPeer(queryClient: QueryClient, peerId: string, isBlocked: boolean) {
  queryClient.setQueryData<ApiChatInfo>(chatKeys.info(peerId), (info) => (info ? { ...info, isBlockedByReceiver: isBlocked } : info))
}

// Cập nhật trạng thái hiện diện của một người trong danh sách hội thoại và hồ sơ đang cache
export function patchUserStatus(queryClient: QueryClient, userId: string, status: ApiStatus) {
  const patchUser = (user: ApiChatUser) => (user._id === userId ? { ...user, status } : user)
  updateConversations(queryClient, (chats) => chats.map((chat) => ({ ...chat, senderId: patchUser(chat.senderId), receiverId: patchUser(chat.receiverId) })))
  queryClient.setQueryData<ApiUser>(chatKeys.peer(userId), (user) => (user ? { ...user, status } : user))
}
