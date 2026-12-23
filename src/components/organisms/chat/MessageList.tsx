import { useEffect, useRef } from 'react'
import { AttachmentCard, ImageGrid, MessageBubble } from '@/components/molecules'
import type { Message } from '@/types/message'
import type { User } from '@/types/user'

interface MessageListProps {
  messages: Message[]
  currentUser: User
  peer: User
}

// Vẽ phần nội dung của một tin nhắn theo loại: văn bản, ảnh hoặc file
function renderContent(message: Message) {
  switch (message.type) {
    case 'text':
      return message.text
    case 'images':
      return <ImageGrid images={message.images} />
    case 'file':
      return <AttachmentCard fileName={message.file.name} fileSize={message.file.size} />
  }
}

// Danh sách tin nhắn cuộn dọc, tự cuộn xuống cuối khi có tin mới
export function MessageList({ messages, currentUser, peer }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' })
  }, [messages.length])

  if (messages.length === 0) {
    return <p className="flex flex-1 items-center justify-center text-sm text-text">Hãy gửi lời chào đầu tiên.</p>
  }

  return (
    <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-6">
      {messages.map((message) => {
        const isOut = message.senderId === currentUser.id
        const sender = isOut ? currentUser : peer

        return (
          <MessageBubble
            key={message.id}
            direction={isOut ? 'out' : 'in'}
            senderName={isOut ? 'Bạn' : sender.name}
            avatarUrl={sender.avatarUrl}
            time={message.time}
            seen={message.seen}
            plain={message.type === 'images'}
          >
            {renderContent(message)}
          </MessageBubble>
        )
      })}
      <div ref={bottomRef} />
    </div>
  )
}
