import { Dropdown, type MenuProps } from 'antd'
import { Ban, EllipsisVertical, Info, MessageSquare, ShieldCheck, UserMinus } from 'lucide-react'
import { Avatar, IconButton } from '@/components/atoms'

interface ContactItemProps {
  name: string
  avatarUrl?: string
  isBlocked?: boolean
  onMessage?: () => void
  onViewDetail?: () => void
  onToggleBlock?: () => void
  onRemove?: () => void
}

// Một liên hệ trong danh bạ, nút menu bên phải mở các thao tác nhắn tin, xem chi tiết, chặn và xóa
export function ContactItem({ name, avatarUrl, isBlocked = false, onMessage, onViewDetail, onToggleBlock, onRemove }: ContactItemProps) {
  const items: MenuProps['items'] = [
    { key: 'message', label: 'Nhắn tin', icon: <MessageSquare className="size-4" />, onClick: onMessage },
    { key: 'detail', label: 'Xem chi tiết', icon: <Info className="size-4" />, onClick: onViewDetail },
    {
      key: 'block',
      label: isBlocked ? 'Bỏ chặn' : 'Chặn',
      icon: isBlocked ? <ShieldCheck className="size-4" /> : <Ban className="size-4" />,
      onClick: onToggleBlock,
    },
    { type: 'divider' },
    { key: 'remove', label: 'Xóa liên hệ', icon: <UserMinus className="size-4" />, danger: true, onClick: onRemove },
  ]

  return (
    <div className="flex items-center gap-3 py-2">
      <Avatar name={name} src={avatarUrl} size="xs" />
      <span className="flex-1 truncate text-sm font-medium text-text">{name}</span>
      {isBlocked && <span className="text-xs text-danger">Đã chặn</span>}
      <Dropdown trigger={['click']} placement="bottomRight" menu={{ items }}>
        <IconButton size="sm" label={`Tùy chọn của ${name}`} icon={<EllipsisVertical className="size-4" />} />
      </Dropdown>
    </div>
  )
}
