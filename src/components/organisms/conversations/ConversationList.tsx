import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { IconButton } from '@/components/atoms'
import { useChatUi } from '@/hooks/useChatUi'
import { ConversationItem, SearchInput, SectionHeader } from '@/components/molecules'
import type { Conversation } from '@/types/conversation'
import { formatConversationTime } from '@/utils/formatConversationTime'

interface ConversationListProps {
  conversations: Conversation[]
  isLoading?: boolean
  error?: string | null
  activeId?: string | null
  onSelect: (id: string) => void
  onAdd?: () => void
}

// Danh sách hội thoại có ô tìm kiếm theo tên, mỗi dòng hiện tin nhắn cuối, giờ và số chưa đọc
export function ConversationList({ conversations, isLoading = false, error, activeId, onSelect, onAdd }: ConversationListProps) {
  const [query, setQuery] = useState('')
  const { typingPeerIds } = useChatUi()

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    return keyword ? conversations.filter((item) => item.peer.name.toLowerCase().includes(keyword)) : conversations
  }, [conversations, query])

  // Chọn thông báo trống phù hợp khi chưa có dòng nào để hiển thị
  const renderEmpty = () => {
    if (isLoading) return <p className="px-6 text-sm text-text">Đang tải...</p>
    if (error) return <p className="px-6 text-sm text-danger">{error}</p>
    if (filtered.length === 0) {
      return <p className="px-6 text-sm text-text">{query ? 'Không tìm thấy hội thoại nào.' : 'Chưa có cuộc trò chuyện nào. Chọn một liên hệ trong danh bạ để bắt đầu.'}</p>
    }
    return null
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between px-6 pb-4 pt-6">
        <h2 className="text-xl font-semibold text-emphasis">Tin nhắn</h2>
        <IconButton size="sm" variant="soft" label="Cuộc trò chuyện mới" icon={<Plus className="size-4" />} onClick={onAdd} />
      </header>
      <div className="px-6 pb-6">
        <SearchInput placeholder="Tìm kiếm..." aria-label="Tìm kiếm hội thoại" value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      <div className="flex-1 overflow-y-auto">
        {filtered.length > 0 && (
          <section className="flex flex-col gap-2 pb-6">
            <div className="px-6">
              <SectionHeader title="Tin nhắn" />
            </div>
            <div>
              {filtered.map((item) => (
                <ConversationItem
                  key={item.peer.id}
                  name={item.peer.name}
                  avatarUrl={item.peer.avatarUrl}
                  status={item.peer.status}
                  preview={item.lastMessage.text}
                  time={formatConversationTime(item.lastMessage.createdAt)}
                  unreadCount={item.unreadCount}
                  isTyping={typingPeerIds.includes(item.peer.id)}
                  active={item.peer.id === activeId}
                  onClick={() => onSelect(item.peer.id)}
                />
              ))}
            </div>
          </section>
        )}
        {renderEmpty()}
      </div>
    </div>
  )
}
