import { Ellipsis, Mic, SendHorizontal, Smile } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { IconButton, Input } from '@/components/atoms'

interface MessageComposerProps {
  onSend: (text: string) => void
}

const ICON_CLASS = 'size-5'

// Thanh soạn tin nhắn: ô nhập, các nút phụ và nút gửi; Enter hoặc bấm nút để gửi
export function MessageComposer({ onSend }: MessageComposerProps) {
  const [text, setText] = useState('')
  const canSend = text.trim().length > 0

  // Gửi nội dung đã nhập rồi xóa ô nhập, bỏ qua khi nội dung chỉ có khoảng trắng
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!canSend) return
    onSend(text.trim())
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-line bg-body/80 px-6 py-4 backdrop-blur-sm">
      <IconButton label="Thêm tệp" icon={<Ellipsis className={ICON_CLASS} />} />
      <IconButton label="Chọn emoji" icon={<Smile className={ICON_CLASS} />} />
      <Input
        variant="filled"
        placeholder="Nhập tin nhắn..."
        aria-label="Nhập tin nhắn"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="flex-1"
      />
      <IconButton label="Ghi âm" icon={<Mic className={ICON_CLASS} />} />
      <IconButton type="submit" size="lg" variant="primary" label="Gửi" icon={<SendHorizontal className={ICON_CLASS} />} disabled={!canSend} />
    </form>
  )
}
