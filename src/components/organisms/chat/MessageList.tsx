import { useLayoutEffect, useRef, type UIEvent } from 'react'
import { CHAT_BACKGROUND_OPTIONS } from '@/constants/appearanceOptions'
import { useCall } from '@/hooks/useCall'
import { useTheme } from '@/hooks/useTheme'
import type { MessageActionHandlers } from '@/queries'
import type { Message } from '@/types/message'
import type { User } from '@/types/user'
import { formatDayLabel } from '@/utils/formatters'
import { groupMessagesByDay } from '@/utils/groupMessages'
import { MessageItem } from './MessageItem'

// Dòng phân cách giữa các ngày trong khung chat
function DateSeparator({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 text-xs text-text">
      <span className="h-px flex-1 bg-line" />
      <span>{label}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}


interface MessageListProps {
  messages: Message[]
  currentUser: User
  peer: User
  hasMore?: boolean
  isLoadingMore?: boolean
  onLoadMore?: () => void
  onRetry?: (message: Message) => void
  actions: MessageActionHandlers
}

// Khoảng cách tới đầu danh sách (px) để bắt đầu tải thêm tin cũ
const LOAD_MORE_THRESHOLD = 80

// Danh sách tin nhắn chia theo ngày, tự cuộn xuống cuối khi có tin mới và tải thêm tin cũ khi cuộn lên đầu mà giữ nguyên vị trí đang đọc
export function MessageList({ messages, currentUser, peer, hasMore = false, isLoadingMore = false, onLoadMore, onRetry, actions }: MessageListProps) {
  const { startCall } = useCall()
  const { chatBackground } = useTheme()
  const backgroundStyle = CHAT_BACKGROUND_OPTIONS.find((option) => option.id === chatBackground)?.style
  const containerRef = useRef<HTMLDivElement>(null)
  const heightBeforeLoadRef = useRef<number | null>(null)
  const lastIdRef = useRef<string | null>(null)

  // Sau khi danh sách đổi: nếu vừa tải tin cũ thì bù lại chiều cao mới để không nhảy vị trí, nếu có tin mới ở cuối thì cuộn xuống
  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return
    if (heightBeforeLoadRef.current !== null) {
      container.scrollTop += container.scrollHeight - heightBeforeLoadRef.current
      heightBeforeLoadRef.current = null
      return
    }
    const lastId = messages[messages.length - 1]?.id ?? null
    if (lastId !== lastIdRef.current) container.scrollTop = container.scrollHeight
    lastIdRef.current = lastId
  }, [messages])

  // Khi cuộn gần đầu danh sách thì ghi nhớ chiều cao hiện tại và tải trang cũ hơn
  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const container = event.currentTarget
    if (container.scrollTop > LOAD_MORE_THRESHOLD || !hasMore || isLoadingMore) return
    heightBeforeLoadRef.current = container.scrollHeight
    onLoadMore?.()
  }

  if (messages.length === 0) {
    return <p className="flex flex-1 items-center justify-center text-sm text-text">Hãy gửi lời chào đầu tiên.</p>
  }

  return (
    <div ref={containerRef} onScroll={handleScroll} style={backgroundStyle} className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-6">
      {isLoadingMore && <p className="text-center text-xs text-text">Đang tải tin cũ...</p>}
      {groupMessagesByDay(messages).map((group) => (
        <div key={group.dayKey} className="flex flex-col gap-3">
          <DateSeparator label={formatDayLabel(group.entries[0].message.createdAt)} />
          {group.entries.map(({ message, isClusterEnd }) => {
            const isOut = message.senderId === currentUser.id
            const sender = isOut ? currentUser : peer
            return (
              <MessageItem
                key={message.id}
                message={message}
                currentUserId={currentUser.id}
                senderName={isOut ? 'Bạn' : sender.name}
                peerName={peer.name}
                avatarUrl={sender.avatarUrl}
                showInfo={isClusterEnd}
                actions={actions}
                onRetry={onRetry}
                onRedial={(isVideo) => startCall(peer, isVideo)}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}
