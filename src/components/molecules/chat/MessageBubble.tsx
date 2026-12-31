import { CheckCheck, Pin } from 'lucide-react'
import type { ReactNode } from 'react'
import { Avatar } from '@/components/atoms'
import { cn } from '@/utils/cn'

type MessageDirection = 'in' | 'out'

interface MessageBubbleProps {
  id?: string
  direction: MessageDirection
  senderName: string
  avatarUrl?: string
  time: string
  seen?: boolean
  plain?: boolean
  isPinned?: boolean
  // Dòng người gửi và giờ chỉ hiện ở tin cuối của mỗi cụm cùng người gửi
  showInfo?: boolean
  localStatus?: 'sending' | 'failed'
  uploadProgress?: number
  onRetry?: () => void
  // Thanh thao tác cạnh bong bóng (hiện khi rê chuột) và cảm xúc dưới bong bóng
  actions?: ReactNode
  reactions?: ReactNode
  children: ReactNode
}

// Dòng trạng thái của tin chưa gửi xong: đang gửi hoặc lỗi kèm nút gửi lại
function LocalStatus({ status, progress, onRetry }: { status: 'sending' | 'failed'; progress?: number; onRetry?: () => void }) {
  if (status === 'sending') return <span>{progress === undefined ? 'Đang gửi' : progress >= 100 ? 'Đang xử lý' : `Đang gửi ${progress}%`}</span>
  return (
    <span className="flex items-center gap-2 text-danger">
      Gửi lỗi
      <button type="button" onClick={onRetry} className="font-semibold underline">
        Gửi lại
      </button>
    </span>
  )
}

// Tin nhắn gồm phần nội dung và dòng thông tin người gửi; plain dùng cho ảnh không cần khung bong bóng
export function MessageBubble({ id, direction, senderName, avatarUrl, time, seen = false, plain = false, isPinned = false, showInfo = true, localStatus, uploadProgress, onRetry, actions, reactions, children }: MessageBubbleProps) {
  const isOut = direction === 'out'

  return (
    <div id={id} className={cn('flex flex-col gap-2', isOut ? 'items-end' : 'items-start')}>
      <div className={cn('group flex max-w-[80%] items-center gap-1', Boolean(reactions) && 'mb-3')}>
        {isOut && actions}
        <div className="relative min-w-0">
          <div
            className={cn(
              'wrap-break-word',
              !plain && 'rounded-sm px-5 py-3 text-sm',
              !plain && showInfo && (isOut ? 'rounded-br-none' : 'rounded-bl-none'),
              !plain && (isOut ? 'bg-bubble-out text-emphasis' : 'bg-bubble-in text-text shadow-card'),
            )}
          >
            {children}
          </div>
          {isPinned && (
            <span
              title="Tin đã ghim"
              className={cn('absolute -top-2 flex size-5 items-center justify-center rounded-full border border-line bg-body shadow-card', isOut ? '-left-2' : '-right-2')}
            >
              <Pin className="size-3 text-warning-text" aria-label="Tin đã ghim" />
            </span>
          )}
          {reactions && <div className="absolute -bottom-3 right-2">{reactions}</div>}
        </div>
        {!isOut && actions}
      </div>
      {localStatus ? (
        <div className="text-xs text-text">
          <LocalStatus status={localStatus} progress={uploadProgress} onRetry={onRetry} />
        </div>
      ) : (
        showInfo && (
          <div className="flex items-center gap-2 text-xs text-text">
            {!isOut && <Avatar name={senderName} src={avatarUrl} size="xs" />}
            {isOut && <CheckCheck className={cn('size-4', seen ? 'text-success' : 'text-text')} aria-label={seen ? 'Đã xem' : 'Đã gửi'} />}
            {isOut ? <span>{time}</span> : <span className="font-semibold text-emphasis">{senderName}</span>}
            {isOut ? <span className="font-semibold text-emphasis">{senderName}</span> : <span>{time}</span>}
            {isOut && <Avatar name={senderName} src={avatarUrl} size="xs" />}
          </div>
        )
      )}
    </div>
  )
}
