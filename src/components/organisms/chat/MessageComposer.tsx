import { message } from 'antd'
import { Mic, Paperclip, SendHorizontal } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { IconButton, Input } from '@/components/atoms'
import { EmojiPicker, PendingAttachments, VoiceRecorderBar } from '@/components/molecules'
import { useCall } from '@/hooks/useCall'
import { useVoiceRecorder } from '@/hooks/useVoiceRecorder'
import type { PendingAttachment } from '@/types/message'
import { buildAttachments } from '@/utils/buildAttachments'

interface MessageComposerProps {
  onSend: (text: string, attachments: PendingAttachment[]) => void
  onTyping?: () => void
  disabled?: boolean
  // Có lý do thì ô soạn tin bị thay bằng thông báo, dùng khi hai bên chặn nhau
  lockedReason?: string
}

const ICON_CLASS = 'size-5'

// Thanh soạn tin nhắn: chọn tệp đính kèm có xem trước, ô nhập và nút gửi; Enter hoặc bấm nút để gửi
export function MessageComposer({ onSend, onTyping, disabled = false, lockedReason }: MessageComposerProps) {
  const [text, setText] = useState('')
  const [attachments, setAttachments] = useState<PendingAttachment[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const canSend = !disabled && (text.trim().length > 0 || attachments.length > 0)
  const { session } = useCall()
  const voice = useVoiceRecorder({ onFinish: (attachment) => onSend('', [attachment]), onError: (error) => message.error(error) })
  // Micro đang bận khi có cuộc gọi, và không trộn tin thoại với tệp đang chờ gửi
  const isMicBlocked = disabled || session !== null || attachments.length > 0

  // Đang ghi mà bị khóa ô soạn tin hoặc có cuộc gọi tới thì hủy bản ghi để không ghi ngầm
  const { cancel: cancelVoice } = voice
  const mustStopVoice = disabled || Boolean(lockedReason) || session !== null
  useEffect(() => {
    if (mustStopVoice) cancelVoice()
  }, [mustStopVoice, cancelVoice])

  // Thêm các tệp vừa chọn vào danh sách, tệp quá lớn hoặc quá số lượng bị từ chối kèm thông báo
  const handleFilesChosen = (event: ChangeEvent<HTMLInputElement>) => {
    const { accepted, error } = buildAttachments(attachments, Array.from(event.target.files ?? []))
    event.target.value = ''
    if (error) message.error(error)
    if (accepted.length > 0) setAttachments((current) => [...current, ...accepted])
  }

  // Bỏ một tệp khỏi danh sách và giải phóng link xem trước của nó
  const handleRemove = (index: number) => {
    const removed = attachments[index]
    if (removed?.previewUrl) URL.revokeObjectURL(removed.previewUrl)
    setAttachments((current) => current.filter((_, position) => position !== index))
  }

  // Gửi nội dung và tệp đã chọn rồi xóa ô nhập, link xem trước chuyển cho tin đang gửi nên không giải phóng ở đây
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!canSend) return
    onSend(text.trim(), attachments)
    setText('')
    setAttachments([])
  }

  // Chèn emoji vào cuối nội dung đang soạn
  const handleEmojiPick = (emoji: string) => {
    setText((current) => current + emoji)
    onTyping?.()
  }

  if (lockedReason) return <p className="border-t border-line bg-body/80 px-6 py-4 text-center text-sm text-text">{lockedReason}</p>

  return (
    <form onSubmit={handleSubmit}>
      {attachments.length > 0 && <PendingAttachments items={attachments} onRemove={handleRemove} />}
      <div className="flex items-center gap-2 border-t border-line bg-body/80 px-6 py-4 backdrop-blur-sm">
        {voice.isRecording ? (
          <VoiceRecorderBar seconds={voice.seconds} levels={voice.liveLevels} isPaused={voice.isPaused} previewUrl={voice.previewUrl} onPause={voice.pause} onResume={voice.resume} onCancel={voice.cancel} onSend={voice.stop} />
        ) : (
          <>
            <input ref={fileInputRef} type="file" multiple hidden onChange={handleFilesChosen} />
            <IconButton label="Đính kèm tệp" icon={<Paperclip className={ICON_CLASS} />} disabled={disabled} onClick={() => fileInputRef.current?.click()} />
            <EmojiPicker onPick={handleEmojiPick} disabled={disabled} />
            <Input
              variant="filled"
              placeholder="Nhập tin nhắn"
              aria-label="Nhập tin nhắn"
              value={text}
              disabled={disabled}
              onChange={(event) => {
                setText(event.target.value)
                onTyping?.()
              }}
              className="flex-1"
            />
            {voice.isSupported && <IconButton label="Ghi âm" icon={<Mic className={ICON_CLASS} />} disabled={isMicBlocked} onClick={voice.start} />}
            <IconButton type="submit" size="lg" variant="primary" label="Gửi" icon={<SendHorizontal className={ICON_CLASS} />} disabled={!canSend} />
          </>
        )}
      </div>
    </form>
  )
}
