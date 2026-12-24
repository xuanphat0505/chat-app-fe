import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query'
import { messageApi } from '@/apis/messageApi'
import type { Message, MessagesPage } from '@/types/message'
import { mapMessage } from '@/utils/mapMessage'
import { chatKeys } from './queryKeys'

// Gộp các trang (trang đầu là mới nhất) thành một danh sách từ cũ đến mới và bỏ tin trùng id
function mergePages(data: InfiniteData<MessagesPage, number>): Message[] {
  const seen = new Set<string>()
  return [...data.pages].reverse().flatMap((page) =>
    page.messages.filter((message) => {
      if (seen.has(message.id)) return false
      seen.add(message.id)
      return true
    }),
  )
}

// Tải lịch sử của một hội thoại theo trang, không tự tải lại vì dữ liệu được giữ mới bằng socket và tải trang theo offset dễ lệch
export function useMessagesQuery(peerId: string) {
  return useInfiniteQuery({
    queryKey: chatKeys.messages(peerId),
    queryFn: async ({ pageParam }): Promise<MessagesPage> => {
      const response = await messageApi.getHistory(peerId, pageParam)
      return { page: response.pagination.page, hasMore: response.pagination.hasMore, messages: response.data.map(mapMessage) }
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.page + 1 : undefined),
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    select: mergePages,
  })
}
