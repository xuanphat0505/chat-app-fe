import { Check } from 'lucide-react'
import type { CSSProperties } from 'react'
import { cn } from '@/utils/cn'

interface SwatchButtonProps {
  label: string
  selected: boolean
  onClick: () => void
  // Màu nền hoặc hình nền của ô chọn
  style: CSSProperties
  // Dấu chọn đổi màu cho dễ nhìn trên nền đậm
  checkClassName?: string
}

// Ô tròn chọn một màu hoặc một hình nền, ô đang chọn có dấu tích
export function SwatchButton({ label, selected, onClick, style, checkClassName = 'text-primary' }: SwatchButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={selected}
      onClick={onClick}
      style={style}
      className={cn('flex size-8 items-center justify-center rounded-full border border-line bg-surface transition-shadow', selected && 'ring-2 ring-primary ring-offset-2 ring-offset-panel')}
    >
      {selected && <Check className={cn('size-3.5', checkClassName)} aria-hidden />}
    </button>
  )
}
