import { useQuery } from '@tanstack/react-query'
import { userApi } from '@/apis/userApi'
import { chatKeys } from './queryKeys'

// Hồ sơ đầy đủ của chính mình từ server, một nguồn dùng chung cho hồ sơ, danh sách người đã chặn và các nơi khác để chỉ tải một lần
export function useMeQuery() {
  return useQuery({ queryKey: chatKeys.me, queryFn: userApi.getMe })
}
