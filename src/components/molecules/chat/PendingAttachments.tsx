import { Paperclip, X } from 'lucide-react'
import type { PendingAttachment } from '@/types/message'

interface PendingAttachmentsProps {
  items: PendingAttachment[]
  onRemove: (index: number) => void
}

// Dải xem trước các tệp đã chọn nhưng chưa gửi, ảnh hiện hình thu nhỏ, tệp khác hiện tên, mỗi mục có nút bỏ
export function PendingAttachments({ items, onRemove }: PendingAttachmentsProps) {
  return (
    <ul className="flex flex-wrap gap-2 border-t border-line bg-body/80 px-6 pt-3">
      {items.map((item, index) => (
        <li key={`${item.file.name}-${index}`} className="relative flex h-14 items-center gap-2 rounded-sm border border-line bg-panel pr-6">
          {item.previewUrl ? (
            <img src={item.previewUrl} alt={item.file.name} className="size-14 rounded-sm object-cover" />
          ) : (
            <span className="flex size-14 items-center justify-center text-primary">
              <Paperclip className="size-5" aria-hidden />
            </span>
          )}
          <span className="max-w-32 truncate pr-2 text-xs text-text">{item.file.name}</span>
          <button
            type="button"
            aria-label={`Bỏ ${item.file.name}`}
            onClick={() => onRemove(index)}
            className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full text-text hover:bg-black/10 dark:hover:bg-white/10"
          >
            <X className="size-3" aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  )
}
