import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { messageApi } from '@/apis/messageApi'
import { markConversationRead } from './chatCache'

// Tự đánh dấu đã đọc khi hội thoại đang mở có tin chưa đọc và tab đang được xem; tab ẩn thì chờ đến khi hiện lại
export function useMarkConversationRead(peerId: string, unreadCount: number) {
  const queryClient = useQueryClient()

  useEffect(() => {
    if (unreadCount === 0) return
    const markRead = () => {
      if (document.visibilityState !== 'visible') return
      messageApi
        .markRead(peerId)
        .then(() => markConversationRead(queryClient, peerId))
        .catch(() => undefined)
    }
    markRead()
    document.addEventListener('visibilitychange', markRead)
    return () => document.removeEventListener('visibilitychange', markRead)
  }, [peerId, unreadCount, queryClient])
}
