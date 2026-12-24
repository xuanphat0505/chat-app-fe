import { useQuery } from '@tanstack/react-query'
import { useCallback } from 'react'
import { messageApi } from '@/apis/messageApi'
import { useAuth } from '@/hooks/useAuth'
import type { ApiRecentChat } from '@/types/conversation'
import { mapConversation } from '@/utils/mapConversation'
import { chatKeys } from './queryKeys'

// Tải danh sách hội thoại gần đây, dữ liệu trong cache giữ dạng server trả về và được đổi sang kiểu giao diện ở bước select
export function useConversationsQuery() {
  const myId = useAuth().user?.id
  const select = useCallback((chats: ApiRecentChat[]) => (myId ? chats.map((chat) => mapConversation(chat, myId)) : []), [myId])

  return useQuery({ queryKey: chatKeys.conversations, queryFn: messageApi.getRecent, enabled: Boolean(myId), select })
}
