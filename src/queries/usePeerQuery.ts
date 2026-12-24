import { useQuery } from '@tanstack/react-query'
import { userApi } from '@/apis/userApi'
import { mapApiUser } from '@/utils/mapApiUser'
import { chatKeys } from './queryKeys'

// Tải hồ sơ của người đối diện, dùng khi mở hội thoại chưa có trong danh sách (chưa từng nhắn tin)
export function usePeerQuery(peerId: string | null, enabled = true) {
  return useQuery({
    queryKey: chatKeys.peer(peerId ?? ''),
    queryFn: () => userApi.getContactProfile(peerId as string),
    enabled: Boolean(peerId) && enabled,
    select: mapApiUser,
  })
}
