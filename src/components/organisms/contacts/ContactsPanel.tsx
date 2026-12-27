import { Modal, Spin, message } from 'antd'
import { Plus } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { IconButton } from '@/components/atoms'
import { ContactItem, SearchInput } from '@/components/molecules'
import { SOCKET_EVENTS } from '@/constants/socketEvents'
import { useContacts } from '@/hooks/useContacts'
import { useSocketEvent } from '@/hooks/useSocketEvent'
import type { Contact } from '@/types/contact'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { AddContactModal } from './AddContactModal'
import { ContactDetailModal } from './ContactDetailModal'

// Một nhóm liên hệ có chữ cái đầu kèm đường kẻ ngăn phía dưới
function ContactGroupSection({ letter, children }: { letter: string; children: ReactNode }) {
  return (
    <section className="px-6 pb-4">
      <h3 className="border-b border-line pb-2 text-sm font-semibold text-primary">{letter}</h3>
      {children}
    </section>
  )
}

interface ContactsPanelProps {
  onOpenChat: (contactId: string) => void
}

// Panel danh bạ ở cột giữa: tìm kiếm theo tên, danh sách nhóm theo chữ cái, nhắn tin, thêm và xóa liên hệ
export function ContactsPanel({ onOpenChat }: ContactsPanelProps) {
  const { groups, blockedIds, error, isLoading, removeContact, toggleBlock, reload } = useContacts()
  const [query, setQuery] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [detailId, setDetailId] = useState<string | null>(null)
  const [modal, modalHolder] = Modal.useModal()

  // Danh bạ tự cập nhật khi ai đó chấp nhận lời mời hoặc xóa mình khỏi danh bạ
  useSocketEvent(SOCKET_EVENTS.contactAccepted, reload)
  useSocketEvent(SOCKET_EVENTS.contactDeleted, reload)

  // Lọc liên hệ theo tên và bỏ các nhóm không còn ai
  const filteredGroups = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    if (!keyword) return groups
    return groups
      .map((group) => ({ ...group, contacts: group.contacts.filter((contact) => contact.name.toLowerCase().includes(keyword)) }))
      .filter((group) => group.contacts.length > 0)
  }, [groups, query])

  // Hỏi xác nhận trước khi xóa vì server xóa luôn toàn bộ tin nhắn giữa hai người
  const confirmRemove = (contact: Contact) => {
    modal.confirm({
      title: `Xóa ${contact.name}?`,
      content: 'Liên hệ sẽ bị xóa ở cả hai phía và toàn bộ tin nhắn giữa hai bạn cũng bị xóa vĩnh viễn.',
      okText: 'Xóa',
      cancelText: 'Hủy',
      okButtonProps: { danger: true },
      onOk: () => removeContact(contact.id).catch((err) => message.error(getErrorMessage(err))),
    })
  }

  // Chặn hoặc bỏ chặn rồi báo kết quả theo phản hồi của server
  const handleToggleBlock = (contact: Contact) => {
    toggleBlock(contact.id)
      .then((blocked) => message.success(blocked ? `Đã chặn ${contact.name}` : `Đã bỏ chặn ${contact.name}`))
      .catch((err) => message.error(getErrorMessage(err)))
  }

  // Chọn nội dung phần danh sách theo trạng thái tải
  const renderList = () => {
    if (isLoading) return <Spin className="mt-6 w-full" />
    if (error) return <p className="px-6 text-sm text-danger">{error}</p>
    if (filteredGroups.length === 0) return <p className="px-6 text-sm text-text">{query ? 'Không tìm thấy liên hệ nào.' : 'Bạn chưa có liên hệ nào.'}</p>
    return filteredGroups.map((group) => (
      <ContactGroupSection key={group.letter} letter={group.letter}>
        {group.contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            name={contact.name}
            avatarUrl={contact.avatarUrl}
            isBlocked={blockedIds.includes(contact.id)}
            onMessage={() => onOpenChat(contact.id)}
            onViewDetail={() => setDetailId(contact.id)}
            onToggleBlock={() => handleToggleBlock(contact)}
            onRemove={() => confirmRemove(contact)}
          />
        ))}
      </ContactGroupSection>
    ))
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between px-6 pb-4 pt-6">
        <h2 className="text-xl font-semibold text-emphasis">Danh bạ</h2>
        <IconButton size="sm" variant="soft" label="Thêm liên hệ" icon={<Plus className="size-4" />} onClick={() => setIsAdding(true)} />
      </header>
      <div className="px-6 pb-4">
        <SearchInput placeholder="Tìm kiếm liên hệ..." aria-label="Tìm kiếm liên hệ" value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">{renderList()}</div>
      {detailId && <ContactDetailModal contactId={detailId} onClose={() => setDetailId(null)} />}
      {isAdding && <AddContactModal onClose={() => setIsAdding(false)} />}
      {modalHolder}
    </div>
  )
}
