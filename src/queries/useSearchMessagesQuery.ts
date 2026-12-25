import { useQuery } from '@tanstack/react-query'
import { messageApi } from '@/apis/messageApi'
import { chatKeys } from './queryKeys'

// Tìm tin trong hội thoại theo từ khóa, chỉ chạy khi từ khóa không rỗng
export function useSearchMessagesQuery(peerId: string, keyword: string) {
  return useQuery({
    queryKey: chatKeys.search(peerId, keyword),
    queryFn: () => messageApi.search(peerId, keyword),
    enabled: keyword.length > 0,
  })
}
