import { AvatarWithStatus } from '../AvatarWithStatus'
import type { UserStatus } from '@/types/user'
import { cn } from '@/utils/cn'

interface ConversationItemProps {
  name: string
  avatarUrl?: string
  status: UserStatus
  unreadCount?: number
  active?: boolean
  onClick?: () => void
}

// Một dòng hội thoại trong danh sách chat, dòng đang chọn tô nền primary
export function ConversationItem({ name, avatarUrl, status, unreadCount = 0, active = false, onClick }: ConversationItemProps) {
  const hasUnread = unreadCount > 0

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'flex w-full items-center gap-3 px-6 py-1.5 text-left text-sm transition-colors duration-200',
        active ? 'bg-primary text-white' : 'text-text hover:bg-black/5 dark:hover:bg-white/5',
      )}
    >
      <AvatarWithStatus name={name} src={avatarUrl} status={status} />
      <span className={cn('flex-1 truncate', hasUnread && 'font-semibold')}>{name}</span>
      {hasUnread && <span className={cn('text-xs font-semibold', !active && 'text-emphasis')}>{unreadCount}</span>}
    </button>
  )
}
