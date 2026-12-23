import { Pin, Plus, X } from 'lucide-react'
import { IconButton } from '@/components/atoms'

interface PinnedBarProps {
  count: number
  onAdd?: () => void
  onClose?: () => void
}

// Thanh nền vàng nhạt báo số tin nhắn đã ghim trong cuộc trò chuyện
export function PinnedBar({ count, onAdd, onClose }: PinnedBarProps) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-warning-subtle px-4 py-1 text-sm text-warning-text">
      <Pin className="size-4" aria-hidden />
      <span>{count} đã ghim</span>
      {onAdd && <IconButton size="sm" label="Ghim thêm" icon={<Plus className="size-4" />} onClick={onAdd} className="text-warning-text" />}
      <span className="flex-1" />
      {onClose && <IconButton size="sm" label="Đóng" icon={<X className="size-4" />} onClick={onClose} className="text-warning-text" />}
    </div>
  )
}
