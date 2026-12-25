import { ChevronDown, ChevronUp, Pin, PinOff } from 'lucide-react'
import { useState } from 'react'
import { IconButton } from '@/components/atoms'

export interface PinnedItem {
  id: string
  senderName: string
  text: string
}

interface PinnedBarProps {
  // Các tin đã ghim, tin đầu tiên là tin được xem trước trên thanh
  items: PinnedItem[]
  onJump: (id: string) => void
  onUnpin?: (id: string) => void
}

// Thanh nền trung tính dưới thanh trên của chat, chỉ biểu tượng ghim mang màu vàng: hiện tin ghim đầu tiên, có nhiều tin thì có nút mở danh sách để cuộn tới hoặc bỏ ghim từng tin
export function PinnedBar({ items, onJump, onUnpin }: PinnedBarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [first] = items
  const hasMany = items.length > 1
  if (!first) return null

  return (
    <div className="border-b border-line bg-panel text-sm text-text">
      <div className="flex items-center gap-2 px-4 py-2">
        <button type="button" onClick={() => onJump(first.id)} className="flex min-w-0 flex-1 items-center gap-2 text-left">
          <Pin className="size-4 shrink-0 text-warning-text" aria-hidden />
          <span className="shrink-0 font-semibold text-emphasis">{first.senderName}</span>
          <span className="min-w-0 flex-1 truncate">{first.text}</span>
        </button>
        {hasMany && (
          <button type="button" onClick={() => setIsOpen((value) => !value)} aria-expanded={isOpen} className="flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold text-emphasis transition-colors hover:bg-body">
            {items.length} ghim
            {isOpen ? <ChevronUp className="size-3.5" aria-hidden /> : <ChevronDown className="size-3.5" aria-hidden />}
          </button>
        )}
      </div>
      {hasMany && isOpen && (
        <ul className="max-h-60 overflow-y-auto border-t border-line py-1">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-2 px-4 py-2 transition-colors hover:bg-body">
              <button type="button" onClick={() => onJump(item.id)} className="flex min-w-0 flex-1 flex-col text-left">
                <span className="text-xs font-semibold text-emphasis">{item.senderName}</span>
                <span className="truncate">{item.text}</span>
              </button>
              {onUnpin && <IconButton size="sm" label="Bỏ ghim" icon={<PinOff className="size-4" />} onClick={() => onUnpin(item.id)} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
