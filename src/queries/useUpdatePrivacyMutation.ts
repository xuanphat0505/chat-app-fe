import { useMutation, useQueryClient } from '@tanstack/react-query'
import { message } from 'antd'
import { userApi } from '@/apis/userApi'
import { DEFAULT_PRIVACY } from '@/constants/app'
import type { ApiUser } from '@/types/auth'
import type { PrivacySettings } from '@/types/privacy'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { chatKeys } from './queryKeys'

// Ghi quyền riêng tư vào hồ sơ của mình trong cache, bỏ qua khi hồ sơ chưa được tải
function setPrivacyInCache(queryClient: ReturnType<typeof useQueryClient>, privacy: Partial<PrivacySettings>) {
  queryClient.setQueryData<ApiUser>(chatKeys.me, (me) => (me ? { ...me, privacy: { ...DEFAULT_PRIVACY, ...me.privacy, ...privacy } } : me))
}

// Đổi quyền riêng tư: cập nhật giao diện ngay, hoàn lại đúng các khóa vừa đổi nếu server từ chối; đổi xác nhận đã đọc thì tải lại tin nhắn vì server che hoặc hiện trạng thái đã xem theo công tắc này
export function useUpdatePrivacyMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: userApi.updatePrivacy,
    onMutate: async (patch) => {
      await queryClient.cancelQueries({ queryKey: chatKeys.me })
      const current = { ...DEFAULT_PRIVACY, ...queryClient.getQueryData<ApiUser>(chatKeys.me)?.privacy }
      setPrivacyInCache(queryClient, patch)
      return { previous: Object.fromEntries(Object.keys(patch).map((key) => [key, current[key as keyof PrivacySettings]])) }
    },
    onError: (error, _patch, context) => {
      if (context) setPrivacyInCache(queryClient, context.previous)
      message.error(getErrorMessage(error))
    },
    onSuccess: (privacy, patch) => {
      setPrivacyInCache(queryClient, privacy)
      if ('showReadReceipts' in patch) {
        queryClient.invalidateQueries({ queryKey: ['messages'] })
        queryClient.invalidateQueries({ queryKey: chatKeys.conversations })
      }
    },
  })
}
