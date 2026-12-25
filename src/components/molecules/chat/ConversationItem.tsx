import { AvatarWithStatus } from '../AvatarWithStatus'
import type { UserStatus } from '@/types/user'
import { cn } from '@/utils/cn'

interface ConversationItemProps {
  name: string
  avatarUrl?: string
  status: UserStatus
  preview?: string
  time?: string
  unreadCount?: number
  isTyping?: boolean
  active?: boolean
  onClick?: () => void
}

// Một dòng hội thoại trong danh sách chat gồm tên, giờ, tin nhắn cuối và số chưa đọc, khi người kia đang soạn tin thì thay tin nhắn cuối bằng dòng báo, dòng đang chọn tô nền primary
export function ConversationItem({ name, avatarUrl, status, preview, time, unreadCount = 0, isTyping = false, active = false, onClick }: ConversationItemProps) {
  const hasUnread = unreadCount > 0

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'flex w-full items-center gap-3 px-6 py-2 text-left text-sm transition-colors duration-200',
        active ? 'bg-primary text-white' : 'text-text hover:bg-black/5 dark:hover:bg-white/5',
      )}
    >
      <AvatarWithStatus name={name} src={avatarUrl} status={status} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center justify-between gap-2">
          <span className={cn('truncate', hasUnread && 'font-semibold', !active && hasUnread && 'text-emphasis')}>{name}</span>
          {time && <span className={cn('shrink-0 text-xs', active ? 'text-white/80' : 'text-text')}>{time}</span>}
        </span>
        <span className="flex items-center justify-between gap-2">
          {isTyping ? (
            <span className={cn('animate-pulse truncate text-xs', active ? 'text-white' : 'text-primary')}>Đang soạn tin...</span>
          ) : (
            <span className={cn('truncate text-xs', active ? 'text-white/80' : hasUnread ? 'font-semibold text-emphasis' : 'text-text')}>{preview}</span>
          )}
          {hasUnread && <span className={cn('shrink-0 text-xs font-semibold', !active && 'text-emphasis')}>{unreadCount}</span>}
        </span>
      </span>
    </button>
  )
}
