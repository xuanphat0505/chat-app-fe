import { MessageSquareText } from 'lucide-react'
import { Button } from '@/components/atoms'

interface EmptyChatStateProps {
  onStart?: () => void
}

// Màn hình chào khi chưa chọn hội thoại nào
export function EmptyChatState({ onStart }: EmptyChatStateProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
      <span className="flex size-24 items-center justify-center rounded-full bg-primary-subtle text-primary">
        <MessageSquareText className="size-10" aria-hidden />
      </span>
      <h2 className="text-xl font-semibold text-emphasis">Chào mừng bạn đến với ứng dụng chat</h2>
      <p className="max-w-sm text-sm text-text">Chọn một cuộc trò chuyện ở danh sách bên trái hoặc bắt đầu một cuộc trò chuyện mới.</p>
      {onStart && <Button onClick={onStart}>Bắt đầu</Button>}
    </div>
  )
}
