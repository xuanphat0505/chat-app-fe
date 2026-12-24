import { message as toast } from 'antd'
import { PinnedBar, TypingIndicator } from '@/components/molecules'
import { useChatUi } from '@/hooks/useChatUi'
import { useTypingEmitter } from '@/hooks/useTypingEmitter'
import { useConversationsQuery, useMarkConversationRead, useMessageActions, useMessagesQuery, useSendMessageMutation } from '@/queries'
import type { PendingAttachment } from '@/types/message'
import type { User } from '@/types/user'
import { describeMessage } from '@/utils/describeMessage'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { scrollToMessage } from '@/utils/scrollToMessage'
import { ChatTopbar } from './ChatTopbar'
import { MessageComposer } from './MessageComposer'
import { MessageList } from './MessageList'

interface ChatWindowProps {
  peer: User
  currentUser: User
}

// Khung chat của một hội thoại: thanh trên, lịch sử tin nhắn theo trang, báo đang gõ và ô soạn tin; đặt key theo người đối diện để mỗi hội thoại có trạng thái cuộn riêng
export function ChatWindow({ peer, currentUser }: ChatWindowProps) {
  const history = useMessagesQuery(peer.id)
  const { send, retry } = useSendMessageMutation(peer.id)
  const { typingPeerIds } = useChatUi()
  const { notifyTyping, stopTyping } = useTypingEmitter(peer.id)
  const conversations = useConversationsQuery()
  const actions = useMessageActions(currentUser.id)

  // Có tin chưa đọc trong hội thoại đang mở thì tự đánh dấu đã đọc
  const unreadCount = conversations.data?.find((item) => item.peer.id === peer.id)?.unreadCount ?? 0
  useMarkConversationRead(peer.id, unreadCount)

  // Gửi tin kèm tệp và báo dừng gõ ngay
  const handleSend = (text: string, attachments: PendingAttachment[]) => {
    stopTyping()
    send(text, attachments)
  }

  // Tin ghim lấy từ phần lịch sử đã tải, tin ghim mới nhất nằm cuối
  const pinned = history.data?.filter((item) => item.isPinned && !item.isRevoked) ?? []
  const latestPinned = pinned[pinned.length - 1]

  // Cuộn tới tin ghim mới nhất, nhắc người dùng khi tin đó ở tận trang cũ chưa tải
  const handleJumpToPinned = () => {
    if (latestPinned && !scrollToMessage(latestPinned.id)) toast.info('Tin ghim nằm ở phần tin cũ chưa tải, hãy cuộn lên để tải thêm')
  }

  // Chọn nội dung vùng tin nhắn: đang tải, lỗi hoặc danh sách
  const renderBody = () => {
    if (history.isPending) return <p className="flex flex-1 items-center justify-center text-sm text-text">Đang tải tin nhắn...</p>
    if (history.isError) return <p className="flex flex-1 items-center justify-center px-6 text-sm text-danger">{getErrorMessage(history.error)}</p>
    return (
      <MessageList
        messages={history.data}
        currentUser={currentUser}
        peer={peer}
        hasMore={history.hasNextPage}
        isLoadingMore={history.isFetchingNextPage}
        onLoadMore={() => history.fetchNextPage()}
        onRetry={retry}
        actions={actions}
      />
    )
  }

  return (
    <div className="flex h-full flex-col">
      <ChatTopbar peer={peer} />
      {latestPinned && <PinnedBar count={pinned.length} previewText={describeMessage(latestPinned)} onClick={handleJumpToPinned} />}
      {renderBody()}
      {typingPeerIds.includes(peer.id) && <TypingIndicator name={peer.name} />}
      <MessageComposer onSend={handleSend} onTyping={notifyTyping} disabled={!history.isSuccess} />
    </div>
  )
}
