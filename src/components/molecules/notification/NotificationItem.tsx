import type { ReactNode } from 'react'
import { Avatar } from '@/components/atoms'
import { cn } from '@/utils/cn'

interface NotificationItemProps {
  name: string
  avatarUrl?: string
  message: ReactNode
  timeText: string
  unread?: boolean
  actions?: ReactNode
}

// Một thông báo gồm avatar, nội dung, thời gian, chấm chưa đọc và hàng nút hành động tùy chọn
export function NotificationItem({ name, avatarUrl, message, timeText, unread = false, actions }: NotificationItemProps) {
  return (
    <div className={cn('flex gap-3 px-6 py-3', unread && 'bg-primary-subtle')}>
      <Avatar name={name} src={avatarUrl} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="text-sm text-text">{message}</p>
        <p className="mt-0.5 text-xs text-text opacity-70">{timeText}</p>
        {actions && <div className="mt-2 flex gap-2">{actions}</div>}
      </div>
      {unread && <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" aria-label="Chưa đọc" />}
    </div>
  )
}
