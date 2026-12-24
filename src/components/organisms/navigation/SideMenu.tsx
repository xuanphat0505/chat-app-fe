import { Bell, CircleUser, Contact, MessagesSquare, Moon, PhoneCall, Settings, Sun } from 'lucide-react'
import type { ReactNode } from 'react'
import { Logo } from '@/components/atoms'
import { NavIconButton, UserMenu } from '@/components/molecules'
import type { SideMenuTab } from '@/types/navigation'
import type { Theme } from '@/types/theme'
import type { User } from '@/types/user'

interface SideMenuProps {
  activeTab: SideMenuTab
  onTabChange: (tab: SideMenuTab) => void
  theme: Theme
  onToggleTheme: () => void
  user: User
  onLogout: () => void
  notificationCount?: number
}

interface TabConfig {
  id: SideMenuTab
  label: string
  icon: ReactNode
}

const ICON_CLASS = 'size-6'

const TABS: TabConfig[] = [
  { id: 'profile', label: 'Hồ sơ', icon: <CircleUser className={ICON_CLASS} /> },
  { id: 'chats', label: 'Tin nhắn', icon: <MessagesSquare className={ICON_CLASS} /> },
  { id: 'contacts', label: 'Danh bạ', icon: <Contact className={ICON_CLASS} /> },
  { id: 'calls', label: 'Cuộc gọi', icon: <PhoneCall className={ICON_CLASS} /> },
  { id: 'notifications', label: 'Thông báo', icon: <Bell className={ICON_CLASS} /> },
  { id: 'settings', label: 'Cài đặt', icon: <Settings className={ICON_CLASS} /> },
]

// Thanh điều hướng dọc bên trái: logo, các tab, nút đổi theme và avatar người dùng
export function SideMenu({ activeTab, onTabChange, theme, onToggleTheme, user, onLogout, notificationCount = 0 }: SideMenuProps) {
  const isDark = theme === 'dark'

  return (
    <nav aria-label="Điều hướng chính" className="flex h-full flex-col items-center bg-sidebar px-2 py-4">
      <Logo />
      <div className="mt-6 flex flex-1 flex-col items-center gap-3">
        {TABS.map((tab) => (
          <NavIconButton key={tab.id} icon={tab.icon} label={tab.label} active={tab.id === activeTab} badge={tab.id === 'notifications' ? notificationCount : 0} onClick={() => onTabChange(tab.id)} />
        ))}
      </div>
      <div className="flex flex-col items-center gap-3">
        <NavIconButton
          icon={isDark ? <Sun className={ICON_CLASS} /> : <Moon className={ICON_CLASS} />}
          label={isDark ? 'Chế độ sáng' : 'Chế độ tối'}
          onClick={onToggleTheme}
        />
        <UserMenu user={user} onLogout={onLogout} />
      </div>
    </nav>
  )
}
