import { useQuery } from '@tanstack/react-query'
import { userApi } from '@/apis/userApi'
import { chatKeys } from './queryKeys'

// Danh sách id những người mình đã chặn, lấy từ hồ sơ của chính mình
export function useBlockedUsersQuery() {
  return useQuery({
    queryKey: chatKeys.blockedUsers,
    queryFn: async () => (await userApi.getMe()).blockedUsers ?? [],
  })
}
