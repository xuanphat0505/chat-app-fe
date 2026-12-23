import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { IconButton } from '@/components/atoms'
import { ConversationItem, SearchInput, SectionHeader } from '@/components/molecules'
import type { Conversation } from '@/types/conversation'

interface ConversationListProps {
  conversations: Conversation[]
  activeId?: string
  onSelect: (id: string) => void
  onAdd?: () => void
}

// Danh sách hội thoại có ô tìm kiếm theo tên, chia hai nhóm đã ghim và tin nhắn thường
export function ConversationList({ conversations, activeId, onSelect, onAdd }: ConversationListProps) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    return keyword ? conversations.filter((item) => item.peer.name.toLowerCase().includes(keyword)) : conversations
  }, [conversations, query])

  const pinned = filtered.filter((item) => item.pinned)
  const others = filtered.filter((item) => !item.pinned)

  // Vẽ một nhóm hội thoại gồm tiêu đề và các dòng
  const renderGroup = (title: string, items: Conversation[]) =>
    items.length > 0 && (
      <section className="flex flex-col gap-2 pb-6">
        <div className="px-6">
          <SectionHeader title={title} />
        </div>
        <div>
          {items.map((item) => (
            <ConversationItem
              key={item.id}
              name={item.peer.name}
              avatarUrl={item.peer.avatarUrl}
              status={item.peer.status}
              unreadCount={item.unreadCount}
              active={item.id === activeId}
              onClick={() => onSelect(item.id)}
            />
          ))}
        </div>
      </section>
    )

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
        {renderGroup('Đã ghim', pinned)}
        {renderGroup('Tin nhắn', others)}
        {filtered.length === 0 && <p className="px-6 text-sm text-text">Không tìm thấy hội thoại nào.</p>}
      </div>
    </div>
  )
}
