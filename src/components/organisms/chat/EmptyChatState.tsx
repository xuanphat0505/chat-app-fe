import { MessageSquareText } from 'lucide-react'
import { Button } from '@/components/atoms'

interface EmptyChatStateProps {
  onStart?: () => void
}

// Màn hình trống khi chưa chọn hội thoại nào
export function EmptyChatState({ onStart }: EmptyChatStateProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
      <span className="flex size-24 items-center justify-center rounded-full bg-primary-subtle text-primary">
        <MessageSquareText className="size-10" aria-hidden />
      </span>
      <h2 className="text-xl font-semibold text-emphasis">Chọn một cuộc trò chuyện</h2>
      <p className="max-w-sm text-sm text-text">Mở một hội thoại ở danh sách bên trái để đọc và trả lời, hoặc bắt đầu một hội thoại mới.</p>
      {onStart && <Button onClick={onStart}>Bắt đầu</Button>}
    </div>
  )
}
