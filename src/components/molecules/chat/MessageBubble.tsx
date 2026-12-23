import { CheckCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { Avatar } from '@/components/atoms'
import { cn } from '@/utils/cn'

type MessageDirection = 'in' | 'out'

interface MessageBubbleProps {
  direction: MessageDirection
  senderName: string
  avatarUrl?: string
  time: string
  seen?: boolean
  plain?: boolean
  children: ReactNode
}

// Tin nhắn gồm phần nội dung và dòng thông tin người gửi; plain dùng cho ảnh không cần khung bong bóng
export function MessageBubble({ direction, senderName, avatarUrl, time, seen = false, plain = false, children }: MessageBubbleProps) {
  const isOut = direction === 'out'

  return (
    <div className={cn('flex flex-col gap-2', isOut ? 'items-end' : 'items-start')}>
      <div
        className={cn(
          'max-w-[80%]',
          !plain && 'rounded-sm px-5 py-3 text-sm',
          !plain && (isOut ? 'bg-bubble-out text-emphasis' : 'bg-bubble-in text-text shadow-card'),
        )}
      >
        {children}
      </div>
      <div className="flex items-center gap-2 text-xs text-text">
        {!isOut && <Avatar name={senderName} src={avatarUrl} size="xs" />}
        {isOut && <CheckCheck className={cn('size-4', seen ? 'text-success' : 'text-text')} aria-label={seen ? 'Đã xem' : 'Đã gửi'} />}
        {isOut ? <span>{time}</span> : <span className="font-semibold text-emphasis">{senderName}</span>}
        {isOut ? <span className="font-semibold text-emphasis">{senderName}</span> : <span>{time}</span>}
        {isOut && <Avatar name={senderName} src={avatarUrl} size="xs" />}
      </div>
    </div>
  )
}
