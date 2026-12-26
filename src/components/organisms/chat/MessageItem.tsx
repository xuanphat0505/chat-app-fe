import { message as toast } from 'antd'
import { MessageActions, MessageBubble, MessageReactions } from '@/components/molecules'
import type { MessageActionHandlers } from '@/queries'
import type { Message } from '@/types/message'
import { formatMessageTime } from '@/utils/formatMessageTime'
import { getMessageElementId } from '@/utils/scrollToMessage'
import { MessageContent } from './MessageContent'

interface MessageItemProps {
  message: Message
  currentUserId: string
  senderName: string
  peerName: string
  avatarUrl?: string
  showInfo: boolean
  actions: MessageActionHandlers
  onRetry?: (message: Message) => void
  onRedial?: (isVideo: boolean) => void
}

// Một tin nhắn hoàn chỉnh: bong bóng, thanh thao tác và cảm xúc; tin đang gửi hoặc gửi lỗi chưa có trên server nên không có thao tác
export function MessageItem({ message, currentUserId, senderName, peerName, avatarUrl, showInfo, actions, onRetry, onRedial }: MessageItemProps) {
  const isOut = message.senderId === currentUserId
  const isSaved = !message.localStatus
  const canCopy = Boolean(message.text) && !message.isRevoked

  // Sao chép nội dung chữ của tin vào bộ nhớ tạm
  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.text ?? '')
    toast.success('Đã sao chép')
  }

  return (
    <MessageBubble
      id={getMessageElementId(message.id)}
      direction={isOut ? 'out' : 'in'}
      senderName={senderName}
      avatarUrl={avatarUrl}
      time={formatMessageTime(message.createdAt)}
      seen={message.isRead}
      plain={message.kind === 'image' && !message.text && !message.isRevoked}
      isPinned={message.isPinned && !message.isRevoked}
      showInfo={showInfo}
      localStatus={message.localStatus}
      uploadProgress={message.uploadProgress}
      onRetry={() => onRetry?.(message)}
      actions={
        isSaved && message.kind !== 'call' ? (
          <MessageActions
            isMine={isOut}
            isRevoked={message.isRevoked}
            canCopy={canCopy}
            isPinned={message.isPinned}
            myReaction={message.reactions.find((reaction) => reaction.userId === currentUserId)?.icon}
            onReact={(icon) => actions.toggleReaction(message, icon)}
            onCopy={handleCopy}
            onTogglePin={() => actions.togglePin(message)}
            onRevoke={() => actions.revoke(message)}
            onHide={() => actions.hide(message)}
          />
        ) : undefined
      }
      reactions={
        message.reactions.length > 0 && !message.isRevoked ? (
          <MessageReactions reactions={message.reactions} currentUserId={currentUserId} peerName={peerName} onToggle={(icon) => actions.toggleReaction(message, icon)} />
        ) : undefined
      }
    >
      <MessageContent message={message} isOut={isOut} onRedial={onRedial} />
    </MessageBubble>
  )
}
