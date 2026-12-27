import { message } from 'antd'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { contactApi } from '@/apis/contactApi'
import { notificationApi } from '@/apis/notificationApi'
import { SOCKET_EVENTS } from '@/constants/socketEvents'
import { useDoNotDisturb } from '@/hooks/useDoNotDisturb'
import { useSocketEvent } from '@/hooks/useSocketEvent'
import type { AppNotification } from '@/types/notification'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { mapNotification } from '@/utils/mappers'
import { NotificationsContext } from './notificationsContext'

interface SenderPayload {
  sender?: { username?: string }
  title?: string
}

// Giữ danh sách thông báo cho cả phiên đăng nhập, tự tải lại và hiện toast khi server báo có thông báo mới qua socket
export function NotificationsProvider({ children }: { children: ReactNode }) {
  const isDoNotDisturb = useDoNotDisturb()
  const [items, setItems] = useState<AppNotification[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Tải lại danh sách từ server, lỗi mạng khi tải lại ngầm thì giữ nguyên danh sách cũ
  const reload = useCallback(async () => {
    setItems((await notificationApi.getNotifications()).map(mapNotification))
  }, [])

  // Tải danh sách lần đầu khi vào phiên đăng nhập
  useEffect(() => {
    let isActive = true
    notificationApi
      .getNotifications()
      .then((list) => isActive && setItems(list.map(mapNotification)))
      .catch((err) => isActive && setError(getErrorMessage(err)))
      .finally(() => isActive && setIsLoading(false))
    return () => {
      isActive = false
    }
  }, [])

  // Báo toast (trừ khi đang Bận) rồi đồng bộ lại danh sách khi có thông báo mới, thông báo vẫn được lưu và hiện số trên chuông
  const notify = (text: string) => {
    if (!isDoNotDisturb) message.info(text)
    reload().catch(() => undefined)
  }

  useSocketEvent<SenderPayload>(SOCKET_EVENTS.addedContact, (payload) => notify(`${payload.sender?.username ?? 'Ai đó'} đã gửi cho bạn lời mời kết bạn`))
  useSocketEvent<SenderPayload>(SOCKET_EVENTS.missedCallNotification, (payload) => notify(`Cuộc gọi nhỡ từ ${payload.sender?.username ?? 'ai đó'}`))
  useSocketEvent<SenderPayload>(SOCKET_EVENTS.broadcastNotification, (payload) => notify(payload.title ?? 'Bạn có thông báo mới từ hệ thống'))
  useSocketEvent(SOCKET_EVENTS.contactAccepted, () => !isDoNotDisturb && message.success('Lời mời kết bạn của bạn đã được chấp nhận'))

  // Đánh dấu tất cả đã đọc rồi cập nhật danh sách theo dữ liệu server
  const markAllRead = useCallback(async () => {
    setItems((await notificationApi.markAllRead()).map(mapNotification))
  }, [])

  // Chấp nhận hoặc từ chối lời mời, thành công thì bỏ thông báo đó khỏi danh sách
  const respondToRequest = useCallback(async (notificationId: string, accept: boolean) => {
    await contactApi.respondToRequest(notificationId, accept)
    setItems((current) => current.filter((item) => item.id !== notificationId))
  }, [])

  const unreadCount = items.filter((item) => !item.isRead).length
  const value = useMemo(
    () => ({ items, error, isLoading, unreadCount, markAllRead, respondToRequest }),
    [items, error, isLoading, unreadCount, markAllRead, respondToRequest],
  )

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>
}
