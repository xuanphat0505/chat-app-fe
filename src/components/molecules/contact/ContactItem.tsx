import { EllipsisVertical } from 'lucide-react'
import { Avatar, IconButton } from '@/components/atoms'

interface ContactItemProps {
  name: string
  avatarUrl?: string
  onMenuClick?: () => void
}

// Một liên hệ trong danh bạ, có nút menu ở bên phải
export function ContactItem({ name, avatarUrl, onMenuClick }: ContactItemProps) {
  return (
    <div className="flex items-center gap-3 py-2">
      <Avatar name={name} src={avatarUrl} size="xs" />
      <span className="flex-1 truncate text-sm font-medium text-text">{name}</span>
      <IconButton size="sm" label={`Tùy chọn của ${name}`} icon={<EllipsisVertical className="size-4" />} onClick={onMenuClick} />
    </div>
  )
}
