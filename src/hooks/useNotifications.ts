import { useContext } from 'react'
import { NotificationsContext } from '@/providers/notificationsContext'

// Lấy danh sách thông báo và các thao tác, phải dùng bên trong NotificationsProvider
export function useNotifications() {
  const context = useContext(NotificationsContext)
  if (!context) throw new Error('useNotifications phải được dùng bên trong NotificationsProvider')
  return context
}
