import { message } from 'antd'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { SOCKET_EVENTS } from '@/constants/socketEvents'
import { useAuth } from '@/hooks/useAuth'
import { useDoNotDisturb } from '@/hooks/useDoNotDisturb'
import { useMigrateLegacyPrivacy } from '@/hooks/useMigrateLegacyPrivacy'
import { useChatUi } from '@/hooks/useChatUi'
import { useSocket } from '@/hooks/useSocket'
import { useSocketEvent } from '@/hooks/useSocketEvent'
import { chatKeys } from '@/queries'
import { patchMessageById, setBlockedByPeer, patchUserStatus, markSentMessagesRead, REVOKED_PATCH, setConversationLastMessage, upsertMessage } from '@/queries/chatCache'
import type { ApiStatus } from '@/types/auth'
import type { ApiChatListUpdate, ApiChatUser } from '@/types/conversation'
import type { ApiMessage } from '@/types/message'
import { buildPreviewText, mapMessage, mapReactions } from '@/utils/mappers'

// Tin nhắn đến qua socket: người gửi được populate đầy đủ
type IncomingMessage = ApiMessage & { senderId: ApiChatUser; receiverId?: ApiChatUser; content?: string | null }

// Server lúc gửi tin phát stopTyping với id thuần, lúc người dùng ngừng gõ lại phát { senderId }, nhận cả hai dạng
function readSenderId(payload: string | { senderId: string }) {
  return typeof payload === 'string' ? payload : payload.senderId
}

// Component không có giao diện: nhận sự kiện socket của chat và ghi thẳng vào cache của Query, nối lại mạng thì tải lại dữ liệu
export function ChatSocketSync() {
  const queryClient = useQueryClient()
  const socket = useSocket()
  const { activePeerId, setPeerTyping } = useChatUi()
  const myId = useAuth().user?.id
  const isDoNotDisturb = useDoNotDisturb()
  useMigrateLegacyPrivacy()

  // Tin mới: thêm vào lịch sử nếu đã tải, hội thoại không đang mở thì hiện thông báo nhỏ; tin cuộc gọi đến cả hai phía nên tin do mình gửi thuộc hội thoại với người nhận, và làm mới danh sách hội thoại cùng lịch sử cuộc gọi
  useSocketEvent<IncomingMessage>(SOCKET_EVENTS.sendMessage, (incoming) => {
    const isOwn = incoming.senderId._id === myId
    const peerId = isOwn && incoming.receiverId ? incoming.receiverId._id : incoming.senderId._id
    upsertMessage(queryClient, peerId, mapMessage(incoming))
    if (incoming.type === 'call') {
      queryClient.invalidateQueries({ queryKey: chatKeys.conversations })
      queryClient.invalidateQueries({ queryKey: chatKeys.callHistory })
    }
    if (isOwn || incoming.type === 'call') return
    setPeerTyping(peerId, false)
    if (peerId !== activePeerId && !isDoNotDisturb) message.info(`${incoming.senderId.username}: ${buildPreviewText({ ...incoming, content: incoming.content ?? null }, false)}`)
  })

  // Tin cuối và số chưa đọc của hội thoại thay đổi
  useSocketEvent<ApiChatListUpdate>(SOCKET_EVENTS.updateChatList, (update) => setConversationLastMessage(queryClient, update))

  useSocketEvent<string | { senderId: string }>(SOCKET_EVENTS.typing, (payload) => setPeerTyping(readSenderId(payload), true))
  useSocketEvent<string | { senderId: string }>(SOCKET_EVENTS.stopTyping, (payload) => setPeerTyping(readSenderId(payload), false))

  // Người kia đã đọc tin của mình
  useSocketEvent<{ readerId: string }>(SOCKET_EVENTS.readMessage, ({ readerId }) => markSentMessagesRead(queryClient, readerId))

  // Bạn bè đổi trạng thái hoặc online, offline
  useSocketEvent<{ userId: string; status: ApiStatus }>(SOCKET_EVENTS.changeStatus, ({ userId, status }) => patchUserStatus(queryClient, userId, status))

  // Người kia thả hoặc gỡ cảm xúc, server gửi lại toàn bộ danh sách cảm xúc của tin
  useSocketEvent<{ messageId: string; emoji: ApiMessage['emoji'] }>(SOCKET_EVENTS.reactMessage, ({ messageId, emoji }) => patchMessageById(queryClient, messageId, { reactions: mapReactions(emoji) }))

  // Tin bị thu hồi cho cả hai bên
  useSocketEvent<{ messageId: string }>(SOCKET_EVENTS.revokeMessage, ({ messageId }) => patchMessageById(queryClient, messageId, REVOKED_PATCH))

  // Tin được ghim hoặc bỏ ghim
  useSocketEvent<{ _id: string; isPinned: boolean }>(SOCKET_EVENTS.pinnedMessage, ({ _id, isPinned }) => patchMessageById(queryClient, _id, { isPinned }))

  // Người kia chặn hoặc bỏ chặn mình, ô soạn tin khóa hoặc mở lại ngay
  useSocketEvent<{ userId: string }>(SOCKET_EVENTS.blockedByUser, ({ userId }) => setBlockedByPeer(queryClient, userId, true))
  useSocketEvent<{ userId: string }>(SOCKET_EVENTS.unblockedByUser, ({ userId }) => setBlockedByPeer(queryClient, userId, false))

  // Bị xóa khỏi danh bạ thì tin nhắn giữa hai người cũng bị xóa trên server, tải lại để đồng bộ
  useSocketEvent(SOCKET_EVENTS.contactDeleted, () => {
    queryClient.invalidateQueries({ queryKey: chatKeys.conversations })
    queryClient.invalidateQueries({ queryKey: ['messages'] })
    queryClient.invalidateQueries({ queryKey: ['peer'] })
  })

  // Nối lại sau khi mất kết nối thì có thể đã lỡ sự kiện, đánh dấu dữ liệu chat là cũ để tải lại
  useEffect(() => {
    if (!socket) return
    let hasConnected = socket.connected
    const handleConnect = () => {
      if (hasConnected) {
        queryClient.invalidateQueries({ queryKey: chatKeys.conversations })
        queryClient.invalidateQueries({ queryKey: ['messages'] })
      }
      hasConnected = true
    }
    socket.on('connect', handleConnect)
    return () => {
      socket.off('connect', handleConnect)
    }
  }, [socket, queryClient])

  return null
}
