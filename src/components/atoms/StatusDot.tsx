import type { UserStatus } from '@/types/user'
import { cn } from '@/utils/cn'

interface StatusDotProps {
  status: UserStatus
  className?: string
}

const STATUS_CLASSES: Record<UserStatus, string> = {
  online: 'bg-success',
  away: 'bg-warning',
  invisible: 'bg-offline',
  offline: 'bg-offline',
}

// Chấm tròn 10px thể hiện trạng thái online, away hoặc offline
export function StatusDot({ status, className }: StatusDotProps) {
  return (
    <span
      role="img"
      aria-label={status}
      className={cn('inline-block size-2.5 rounded-full border-2 border-surface', STATUS_CLASSES[status], className)}
    />
  )
}
