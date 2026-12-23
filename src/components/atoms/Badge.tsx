import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

type BadgeVariant = 'primary' | 'danger' | 'neutral'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  primary: 'bg-primary text-white',
  danger: 'bg-danger text-white',
  neutral: 'bg-black/10 text-emphasis dark:bg-white/10',
}

// Huy hiệu nhỏ dạng viên thuốc, thường dùng để hiện số tin chưa đọc
export function Badge({ variant = 'neutral', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold leading-5',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    />
  )
}
