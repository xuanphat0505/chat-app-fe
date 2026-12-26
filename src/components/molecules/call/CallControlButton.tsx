import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

type CallControlVariant = 'default' | 'off' | 'danger' | 'success'

interface CallControlButtonProps {
  icon: ReactNode
  label: string
  variant?: CallControlVariant
  // Chữ nhỏ hiện dưới nút
  caption?: string
  disabled?: boolean
  onClick?: () => void
}

const VARIANT_CLASS: Record<CallControlVariant, string> = {
  default: 'bg-white/15 text-white hover:bg-white/25',
  off: 'bg-white text-neutral-900 hover:bg-white/90',
  danger: 'bg-danger text-white hover:opacity-90',
  success: 'bg-success text-white hover:opacity-90',
}

// Nút tròn của màn hình cuộc gọi: tắt mic, tắt camera, kết thúc, trả lời; bắt buộc có label cho trình đọc màn hình
export function CallControlButton({ icon, label, variant = 'default', caption, disabled = false, onClick }: CallControlButtonProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        aria-label={label}
        title={label}
        disabled={disabled}
        onClick={onClick}
        className={cn('flex size-12 items-center justify-center rounded-full transition-colors duration-200 disabled:opacity-50 sm:size-14', VARIANT_CLASS[variant])}
      >
        {icon}
      </button>
      {caption && <span className="text-xs">{caption}</span>}
    </div>
  )
}
