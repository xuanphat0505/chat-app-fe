import { Pencil } from 'lucide-react'
import { Avatar, IconButton } from '@/components/atoms'
import type { UserStatus } from '@/types/user'
import { StatusSelect } from './StatusSelect'

interface ProfileCoverProps {
  name: string
  avatarUrl?: string
  status: UserStatus
  onStatusChange: (status: UserStatus) => void
  onEdit: () => void
}

// Ảnh bìa, avatar đè lên mép bìa cùng tên, ô chọn trạng thái và nút chỉnh sửa
export function ProfileCover({ name, avatarUrl, status, onStatusChange, onEdit }: ProfileCoverProps) {
  return (
    <div>
      <div className="relative h-40 bg-primary">
        <IconButton
          label="Chỉnh sửa hồ sơ"
          icon={<Pencil className="size-4" />}
          onClick={onEdit}
          className="absolute right-3 top-3 !bg-white/20 !text-white hover:!bg-white/30"
        />
      </div>
      <div className="-mt-9.5 flex flex-col items-center px-6 text-center">
        <Avatar name={name} src={avatarUrl} size="lg" className="ring-4 ring-panel" />
        <h2 className="mt-3 text-lg font-semibold text-emphasis">{name}</h2>
        <StatusSelect status={status} onChange={onStatusChange} />
      </div>
    </div>
  )
}
