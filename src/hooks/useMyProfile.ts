import { useQueryClient } from '@tanstack/react-query'
import { useMeQuery } from '@/queries/useMeQuery'
import { chatKeys } from '@/queries/queryKeys'
import type { ApiUser } from '@/types/auth'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { mapApiProfile } from '@/utils/mappers'

// Hồ sơ của người đang đăng nhập, dùng chung cache với các nơi khác nên mở lại panel là hiện ngay và tự làm mới nền
export function useMyProfile() {
  const queryClient = useQueryClient()
  const { data, error, isPending } = useMeQuery()

  // Ghi đè hồ sơ trong cache bằng dữ liệu mới từ server sau khi chỉnh sửa, mọi nơi đang dùng sẽ đổi theo
  const applyApiUser = (apiUser: ApiUser) => queryClient.setQueryData(chatKeys.me, apiUser)

  return { profile: data ? mapApiProfile(data) : null, error: !data && error ? getErrorMessage(error) : null, isLoading: isPending, applyApiUser }
}
