import { message as toast } from 'antd'
import { useState } from 'react'
import { PinnedBar, TypingIndicator } from '@/components/molecules'
import { useCall } from '@/hooks/useCall'
import { useChatUi } from '@/hooks/useChatUi'
import { useTypingEmitter } from '@/hooks/useTypingEmitter'
import { useBlockedUsersQuery, useChatInfoQuery, useConversationsQuery, useMarkConversationRead, useMessageActions, useMessagesQuery, useSendMessageMutation, useToggleBlockMutation } from '@/queries'
import type { PendingAttachment } from '@/types/message'
import type { User } from '@/types/user'
import { describeMessage } from '@/utils/formatters'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { scrollToMessage } from '@/utils/scrollToMessage'
import { ChatInfoPanel } from './ChatInfoPanel'
import { ChatSearchPanel } from './ChatSearchPanel'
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
  const { typingPeerIds, openConversation } = useChatUi()
  const { startCall } = useCall()
  const { notifyTyping, stopTyping } = useTypingEmitter(peer.id)
  const conversations = useConversationsQuery()
  const actions = useMessageActions(currentUser.id)
  const [isSearching, setIsSearching] = useState(false)
  const [isInfoOpen, setIsInfoOpen] = useState(false)
  const info = useChatInfoQuery(peer.id)
  const blockedUsers = useBlockedUsersQuery()
  const toggleBlock = useToggleBlockMutation(peer.id)
  const isBlockedByMe = blockedUsers.data?.includes(peer.id) ?? false

  // Có tin chưa đọc trong hội thoại đang mở thì tự đánh dấu đã đọc
  const unreadCount = conversations.data?.find((item) => item.peer.id === peer.id)?.unreadCount ?? 0
  useMarkConversationRead(peer.id, unreadCount)

  // Gửi tin kèm tệp và báo dừng gõ ngay
  const handleSend = (text: string, attachments: PendingAttachment[]) => {
    stopTyping()
    send(text, attachments)
  }

  // Tin ghim lấy từ phần lịch sử đã tải, thanh ghim xếp tin mới nhất trong dòng chat lên đầu
  const pinned = history.data?.filter((item) => item.isPinned && !item.isRevoked) ?? []
  const pinnedItems = [...pinned].reverse().map((item) => ({ id: item.id, senderName: item.senderId === currentUser.id ? 'Bạn' : peer.name, text: describeMessage(item) }))

  // Lý do khóa ô soạn tin khi một trong hai bên đã chặn
  const lockedReason = isBlockedByMe ? 'Bạn đã chặn người này. Hãy bỏ chặn để tiếp tục nhắn tin.' : info.data?.isBlockedByReceiver ? 'Bạn không thể trả lời cuộc trò chuyện này.' : undefined

  // Mở bảng thông tin và tải lại để ảnh, tệp mới gửi được tính vào
  const handleOpenInfo = () => {
    setIsInfoOpen(true)
    info.refetch()
  }

  // Cuộn tới một tin, nếu tin nằm ở trang cũ chưa tải thì tải dần các trang cũ cho tới khi gặp tin đó
  const jumpToMessage = async (messageId: string) => {
    if (scrollToMessage(messageId)) return
    let result = await history.fetchNextPage()
    while (!result.data?.some((item) => item.id === messageId) && result.hasNextPage) result = await history.fetchNextPage()
    if (!result.data?.some((item) => item.id === messageId)) return toast.info('Không tìm thấy tin nhắn này')
    // Chờ danh sách vẽ xong các tin vừa tải rồi mới cuộn
    setTimeout(() => scrollToMessage(messageId), 100)
  }

  // Chọn nội dung vùng tin nhắn: đang tải, lỗi hoặc danh sách
  const renderBody = () => {
    if (history.isPending) return <p className="flex flex-1 items-center justify-center text-sm text-text">Đang tải tin nhắn</p>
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
      <ChatTopbar peer={peer} onVoiceCall={() => startCall(peer, false)} onVideoCall={() => startCall(peer, true)} onSearch={() => setIsSearching((value) => !value)} onInfo={handleOpenInfo} onToggleBlock={() => toggleBlock.mutate()} isBlockedByMe={isBlockedByMe} onBack={() => openConversation(null)} />
      {isSearching && <ChatSearchPanel peer={peer} currentUserId={currentUser.id} onSelect={jumpToMessage} onClose={() => setIsSearching(false)} />}
      <PinnedBar items={pinnedItems} onJump={jumpToMessage} onUnpin={(messageId) => pinned.forEach((item) => item.id === messageId && actions.togglePin(item))} />
      {renderBody()}
      {typingPeerIds.includes(peer.id) && <TypingIndicator name={peer.name} />}
      <MessageComposer onSend={handleSend} onTyping={notifyTyping} disabled={!history.isSuccess} lockedReason={lockedReason} />
      <ChatInfoPanel
        open={isInfoOpen}
        peer={peer}
        info={info.data}
        isLoading={info.isPending}
        error={info.error}
        pinned={pinned}
        isBlockedByMe={isBlockedByMe}
        isBlockToggling={toggleBlock.isPending}
        onToggleBlock={() => toggleBlock.mutate()}
        onJumpToMessage={(messageId) => {
          setIsInfoOpen(false)
          jumpToMessage(messageId)
        }}
        onClose={() => setIsInfoOpen(false)}
      />
    </div>
  )
}
