import { MessageSquareText } from 'lucide-react'
import { APP_NAME } from '@/constants/app'
import { cn } from '@/utils/cn'

interface LogoProps {
  showName?: boolean
  className?: string
}

// Logo gồm biểu tượng bong bóng chat, có thể kèm tên ứng dụng
export function Logo({ showName = false, className }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-primary', className)}>
      <MessageSquareText className="size-7" aria-hidden />
      {showName && <span className="text-2xl font-semibold">{APP_NAME}</span>}
    </span>
  )
}
