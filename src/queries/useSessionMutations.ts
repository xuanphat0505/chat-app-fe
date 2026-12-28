import { useMutation, useQueryClient } from '@tanstack/react-query'
import { message } from 'antd'
import { sessionApi } from '@/apis/sessionApi'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { chatKeys } from './queryKeys'

// Đăng xuất một thiết bị, xong thì tải lại danh sách
export function useRevokeSessionMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: sessionApi.revoke,
    onSuccess: () => {
      message.success('Đã đăng xuất thiết bị')
      return queryClient.invalidateQueries({ queryKey: chatKeys.sessions })
    },
    onError: (error) => message.error(getErrorMessage(error)),
  })
}

// Đăng xuất mọi thiết bị khác, xong thì tải lại danh sách
export function useLogoutOthersMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: sessionApi.logoutOthers,
    onSuccess: () => {
      message.success('Đã đăng xuất các thiết bị khác')
      return queryClient.invalidateQueries({ queryKey: chatKeys.sessions })
    },
    onError: (error) => message.error(getErrorMessage(error)),
  })
}
