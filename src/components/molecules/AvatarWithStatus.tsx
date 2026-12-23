import { Avatar, StatusDot } from '@/components/atoms'
import type { UserStatus } from '@/types/user'

interface AvatarWithStatusProps {
  name: string
  src?: string
  status: UserStatus
  size?: 'xs' | 'sm' | 'md' | 'lg'
}

// Avatar kèm chấm trạng thái ở góc dưới bên phải
export function AvatarWithStatus({ name, src, status, size = 'xs' }: AvatarWithStatusProps) {
  return (
    <span className="relative inline-flex shrink-0">
      <Avatar name={name} src={src} size={size} />
      <StatusDot status={status} className="absolute bottom-0 right-0" />
    </span>
  )
}
