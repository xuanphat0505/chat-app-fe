import { AttachmentCard, AudioMessageCard, CallMessageCard, ImageGrid } from '@/components/molecules'
import type { Message } from '@/types/message'

// Vẽ phần tệp đính kèm của tin: lưới ảnh, danh sách thẻ phát tin thoại hoặc danh sách thẻ tệp, bấm tải sẽ mở tệp ở tab mới
function Attachments({ message }: { message: Message }) {
  if (message.kind === 'image') return <ImageGrid images={message.files.map((file) => ({ src: file.url, alt: file.name }))} />
  if (message.kind === 'audio') {
    return (
      <div className="flex flex-col gap-2">
        {message.files.map((file, index) => (
          <AudioMessageCard key={`${file.name}-${index}`} src={file.url} durationSec={file.durationSec} waveform={file.waveform} />
        ))}
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-2">
      {message.files.map((file, index) => (
        <AttachmentCard key={`${file.name}-${index}`} fileName={file.name} fileSize={`${file.sizeMB} MB`} url={file.url} onDownload={() => file.url && window.open(file.url, '_blank', 'noopener,noreferrer')} />
      ))}
    </div>
  )
}

// Vẽ nội dung một tin nhắn theo loại: thu hồi, cuộc gọi, hoặc văn bản kèm ảnh và tệp nếu có
export function MessageContent({ message, isOut, onRedial }: { message: Message; isOut: boolean; onRedial?: (isVideo: boolean) => void }) {
  if (message.isRevoked) return <span className="italic">Tin nhắn đã được thu hồi</span>
  if (message.kind === 'call' && message.call) return <CallMessageCard isVideo={message.call.isVideo} status={message.call.status} durationSec={message.call.durationSec} isOut={isOut} onRedial={onRedial && (() => onRedial(message.call!.isVideo))} />
  const hasFiles = (message.kind === 'image' || message.kind === 'audio' || message.kind === 'file') && message.files.length > 0
  return (
    <div className="flex flex-col gap-2">
      {message.text && <span className="whitespace-pre-wrap">{message.text}</span>}
      {hasFiles && <Attachments message={message} />}
    </div>
  )
}
