import { X } from 'lucide-react'
import { useState } from 'react'
import { IconButton } from '@/components/atoms'
import { SearchInput } from '@/components/molecules'
import { SEARCH_DEBOUNCE_MS } from '@/constants/contact'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useSearchMessagesQuery } from '@/queries'
import type { User } from '@/types/user'
import { formatDayLabel } from '@/utils/formatDayLabel'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { splitByKeyword } from '@/utils/splitByKeyword'

interface ChatSearchPanelProps {
  peer: User
  currentUserId: string
  onSelect: (messageId: string) => void
  onClose: () => void
}

// Tô sáng các đoạn khớp từ khóa trong nội dung kết quả
function Highlighted({ text, keyword }: { text: string; keyword: string }) {
  return (
    <>
      {splitByKeyword(text, keyword).map((part, index) =>
        part.isMatch ? (
          <mark key={index} className="rounded-xs bg-warning-subtle text-warning-text">
            {part.text}
          </mark>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  )
}

// Thanh tìm tin trong hội thoại: ô nhập có độ trễ và danh sách kết quả, bấm một kết quả để cuộn tới tin đó
export function ChatSearchPanel({ peer, currentUserId, onSelect, onClose }: ChatSearchPanelProps) {
  const [input, setInput] = useState('')
  const keyword = useDebouncedValue(input.trim(), SEARCH_DEBOUNCE_MS)
  const search = useSearchMessagesQuery(peer.id, keyword)
  const isWaiting = input.trim() !== keyword || search.isFetching

  // Chọn nội dung phần kết quả theo trạng thái tìm
  const renderResults = () => {
    if (!keyword) return null
    if (search.isError) return <p className="px-4 py-3 text-sm text-danger">{getErrorMessage(search.error)}</p>
    if (isWaiting && !search.data) return <p className="px-4 py-3 text-sm text-text">Đang tìm...</p>
    if (search.data?.length === 0) return <p className="px-4 py-3 text-sm text-text">Không tìm thấy tin nhắn nào.</p>
    return (
      <ul className="max-h-64 overflow-y-auto">
        {search.data?.map((result) => (
          <li key={result._id}>
            <button type="button" onClick={() => onSelect(result._id)} className="flex w-full flex-col gap-0.5 px-4 py-2 text-left hover:bg-primary-subtle">
              <span className="text-xs text-text">
                {result.senderId === currentUserId ? 'Bạn' : peer.name} · {formatDayLabel(result.createdAt)}
              </span>
              <span className="line-clamp-2 text-sm text-emphasis">
                <Highlighted text={result.content} keyword={keyword} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="border-b border-line bg-body">
      <div className="flex items-center gap-2 px-4 py-2">
        <SearchInput autoFocus value={input} onChange={(event) => setInput(event.target.value)} placeholder="Tìm trong cuộc trò chuyện" />
        <IconButton label="Đóng tìm kiếm" icon={<X className="size-5" />} onClick={onClose} />
      </div>
      {renderResults()}
    </div>
  )
}
