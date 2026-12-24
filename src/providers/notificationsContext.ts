import { createContext } from 'react'
import type { AppNotification } from '@/types/notification'

export interface NotificationsContextValue {
  items: AppNotification[]
  error: string | null
  isLoading: boolean
  unreadCount: number
  markAllRead: () => Promise<void>
  respondToRequest: (notificationId: string, accept: boolean) => Promise<void>
}

export const NotificationsContext = createContext<NotificationsContextValue | null>(null)
