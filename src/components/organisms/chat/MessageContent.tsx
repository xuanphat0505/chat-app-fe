import { AttachmentCard, ImageGrid } from '@/components/molecules'
import type { Message } from '@/types/message'
import { describeCall } from '@/utils/describeCall'

// Vẽ phần tệp đính kèm của tin: lưới ảnh hoặc danh sách thẻ tệp, bấm tải sẽ mở tệp ở tab mới
function Attachments({ message }: { message: Message }) {
  if (message.kind === 'image') return <ImageGrid images={message.files.map((file) => ({ src: file.url, alt: file.name }))} />
  return (
    <div className="flex flex-col gap-2">
      {message.files.map((file, index) => (
        <AttachmentCard key={`${file.name}-${index}`} fileName={file.name} fileSize={`${file.sizeMB} MB`} onDownload={() => file.url && window.open(file.url, '_blank', 'noopener,noreferrer')} />
      ))}
    </div>
  )
}

// Vẽ nội dung một tin nhắn theo loại: thu hồi, cuộc gọi, hoặc văn bản kèm ảnh và tệp nếu có
export function MessageContent({ message }: { message: Message }) {
  if (message.isRevoked) return <span className="italic">Tin nhắn đã được thu hồi</span>
  if (message.kind === 'call' && message.call) return <span>{describeCall(message.call)}</span>
  const hasFiles = (message.kind === 'image' || message.kind === 'file') && message.files.length > 0
  return (
    <div className="flex flex-col gap-2">
      {message.text && <span className="whitespace-pre-wrap">{message.text}</span>}
      {hasFiles && <Attachments message={message} />}
    </div>
  )
}
