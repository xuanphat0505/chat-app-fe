import { useQuery } from '@tanstack/react-query'
import { userApi } from '@/apis/userApi'
import { mapChatInfo } from '@/utils/mapChatInfo'
import { chatKeys } from './queryKeys'

// Tải thông tin hội thoại với một người: có bị họ chặn không và ảnh, tệp đã chia sẻ
export function useChatInfoQuery(peerId: string) {
  return useQuery({
    queryKey: chatKeys.info(peerId),
    queryFn: () => userApi.getChatInfo(peerId),
    select: mapChatInfo,
  })
}
