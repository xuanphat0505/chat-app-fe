import { Phone, PhoneMissed, Video, VideoOff } from 'lucide-react'
import { cn } from '@/utils/cn'
import { formatDuration } from '@/utils/formatDuration'

interface CallMessageCardProps {
  isVideo: boolean
  status: 'missed' | 'ended'
  durationSec: number
  isOut: boolean
  // Có truyền thì cuộc gọi nhỡ hiện nút gọi lại
  onRedial?: () => void
}

// Thẻ tin nhắn cuộc gọi: biểu tượng theo loại cuộc gọi, tiêu đề và thời lượng; cuộc gọi nhỡ dùng màu đỏ
export function CallMessageCard({ isVideo, status, durationSec, isOut, onRedial }: CallMessageCardProps) {
  const isMissed = status === 'missed'
  const kindLabel = isVideo ? 'video' : 'thoại'
  const title = isMissed ? (isOut ? `Cuộc gọi ${kindLabel} không được trả lời` : `Cuộc gọi ${kindLabel} nhỡ`) : `Cuộc gọi ${kindLabel}`
  const subtitle = isMissed ? 'Không có phản hồi' : durationSec > 0 ? formatDuration(durationSec) : 'Đã kết thúc'

  let Icon = isVideo ? Video : Phone
  if (isMissed) Icon = isVideo ? VideoOff : PhoneMissed

  return (
    <div className="flex min-w-52 flex-col gap-3">
      <div className="flex items-center gap-3">
      <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-full', isMissed ? 'bg-danger/10 text-danger' : 'bg-primary-subtle text-primary')}>
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className={cn('text-sm font-semibold', isMissed ? 'text-danger' : 'text-emphasis')}>{title}</p>
        <p className="text-xs text-text">{subtitle}</p>
      </div>
      </div>
      {isMissed && onRedial && (
        <button type="button" onClick={onRedial} className="flex items-center justify-center gap-2 rounded-md border border-line px-3 py-1.5 text-sm font-semibold text-emphasis transition-colors hover:bg-black/5">
          <Icon className="size-4" aria-hidden />
          Gọi lại
        </button>
      )}
    </div>
  )
}
