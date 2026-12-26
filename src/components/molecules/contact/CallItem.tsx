import { Phone, PhoneIncoming, PhoneMissed, PhoneOutgoing, Video } from 'lucide-react'
import { Avatar } from '@/components/atoms'
import { cn } from '@/utils/cn'

export type CallDirection = 'incoming' | 'outgoing' | 'missed'
export type CallKind = 'voice' | 'video'

interface CallItemProps {
  name: string
  avatarUrl?: string
  direction: CallDirection
  kind: CallKind
  dateText: string
  durationText: string
  // Có thì cả dòng bấm được, dùng để gọi lại
  onClick?: () => void
}

const DIRECTION_ICONS = {
  incoming: PhoneIncoming,
  outgoing: PhoneOutgoing,
  missed: PhoneMissed,
}

// Một dòng lịch sử cuộc gọi gồm hướng gọi, thời điểm, thời lượng và loại cuộc gọi; có onClick thì là nút gọi lại
export function CallItem({ name, avatarUrl, direction, kind, dateText, durationText, onClick }: CallItemProps) {
  const DirectionIcon = DIRECTION_ICONS[direction]
  const KindIcon = kind === 'video' ? Video : Phone
  const Root = onClick ? 'button' : 'div'

  return (
    <Root {...(onClick && { type: 'button' as const, onClick })} className={cn('flex w-full items-center gap-3 border-b border-line px-6 py-3 text-left', onClick && 'transition-colors duration-200 hover:bg-black/5 dark:hover:bg-white/5')}>
      <Avatar name={name} src={avatarUrl} size="xs" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-text">{name}</p>
        <p className="flex items-center gap-1 text-xs text-text">
          <DirectionIcon className={cn('size-3.5', direction === 'missed' ? 'text-danger' : 'text-success')} aria-hidden />
          <span className="truncate">{dateText}</span>
        </p>
      </div>
      <span className="text-xs text-text">{durationText}</span>
      <KindIcon className="size-4 text-primary" aria-label={kind === 'video' ? 'Cuộc gọi video' : 'Cuộc gọi thoại'} />
    </Root>
  )
}
