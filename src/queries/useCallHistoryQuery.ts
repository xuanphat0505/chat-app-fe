import { useQuery } from '@tanstack/react-query'
import { useCallback } from 'react'
import { callApi } from '@/apis/callApi'
import { useAuth } from '@/hooks/useAuth'
import type { ApiCallRecord } from '@/types/call'
import { mapCallRecord } from '@/utils/mapCallRecord'
import { chatKeys } from './queryKeys'

// Tải lịch sử cuộc gọi, dữ liệu trong cache giữ dạng server trả về và được đổi sang góc nhìn của người dùng ở bước select
export function useCallHistoryQuery() {
  const myId = useAuth().user?.id
  const select = useCallback((records: ApiCallRecord[]) => (myId ? records.map((record) => mapCallRecord(record, myId)) : []), [myId])

  return useQuery({ queryKey: chatKeys.callHistory, queryFn: callApi.getHistory, enabled: Boolean(myId), select })
}
