import { Pin } from 'lucide-react'

interface PinnedBarProps {
  count: number
  // Nội dung tin ghim mới nhất, bấm vào thanh để cuộn tới tin đó
  previewText?: string
  onClick?: () => void
}

// Thanh nền vàng nhạt báo số tin nhắn đã ghim và xem trước tin ghim mới nhất
export function PinnedBar({ count, previewText, onClick }: PinnedBarProps) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center gap-2 border-b border-line bg-warning-subtle px-4 py-1 text-left text-sm text-warning-text">
      <Pin className="size-4 shrink-0" aria-hidden />
      <span className="shrink-0">{count} đã ghim</span>
      {previewText && <span className="min-w-0 flex-1 truncate opacity-80">{previewText}</span>}
    </button>
  )
}
