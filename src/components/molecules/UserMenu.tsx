import { Dropdown } from 'antd'
import { LogOut } from 'lucide-react'
import { AvatarWithStatus } from './AvatarWithStatus'
import type { User } from '@/types/user'

interface UserMenuProps {
  user: User
  onLogout: () => void
}

// Avatar người dùng, bấm vào mở menu có mục đăng xuất
export function UserMenu({ user, onLogout }: UserMenuProps) {
  return (
    <Dropdown
      trigger={['click']}
      placement="topLeft"
      menu={{ items: [{ key: 'logout', label: 'Đăng xuất', icon: <LogOut className="size-4" />, danger: true, onClick: onLogout }] }}
    >
      <button type="button" aria-label={`Menu người dùng ${user.name}`} className="cursor-pointer rounded-full">
        <AvatarWithStatus name={user.name} src={user.avatarUrl} status={user.status} size="sm" />
      </button>
    </Dropdown>
  )
}
