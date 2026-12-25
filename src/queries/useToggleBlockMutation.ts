import { useMutation, useQueryClient } from '@tanstack/react-query'
import { message } from 'antd'
import { userApi } from '@/apis/userApi'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { chatKeys } from './queryKeys'

// Chặn hoặc bỏ chặn một người, kết quả server trả về được ghi vào danh sách đã chặn trong cache
export function useToggleBlockMutation(peerId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => userApi.toggleBlock(peerId),
    onSuccess: (blocked) => {
      queryClient.setQueryData<string[]>(chatKeys.blockedUsers, (ids = []) => (blocked ? [...ids.filter((id) => id !== peerId), peerId] : ids.filter((id) => id !== peerId)))
      message.success(blocked ? 'Đã chặn người này' : 'Đã bỏ chặn')
    },
    onError: (error) => message.error(getErrorMessage(error)),
  })
}
