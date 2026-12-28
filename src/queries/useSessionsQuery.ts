import { useQuery } from '@tanstack/react-query'
import { sessionApi } from '@/apis/sessionApi'
import { chatKeys } from './queryKeys'

// Danh sách thiết bị đang đăng nhập của người dùng
export function useSessionsQuery() {
  return useQuery({ queryKey: chatKeys.sessions, queryFn: sessionApi.list })
}
