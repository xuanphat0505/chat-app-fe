import { useQuery } from '@tanstack/react-query'
import { userApi } from '@/apis/userApi'
import { chatKeys } from './queryKeys'

// Danh sách id những người mình đã chặn, lấy từ hồ sơ của chính mình nên dùng chung dữ liệu với màn hình hồ sơ
export function useBlockedUsersQuery() {
  return useQuery({ queryKey: chatKeys.me, queryFn: userApi.getMe, select: (me) => me.blockedUsers ?? [] })
}
