import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { authApi } from '@/apis/authApi'
import { userApi } from '@/apis/userApi'
import type { ApiUser } from '@/types/auth'
import { chatKeys } from './queryKeys'

type SecurityFlags = Pick<ApiUser, 'is2FAEnabled' | 'isDeviceVerificationEnabled' | 'isLoginAlertEnabled'>

// Ghi các cờ bảo mật server đã xác nhận vào hồ sơ của mình trong cache, bỏ qua khi hồ sơ chưa được tải
function patchMe(queryClient: QueryClient, patch: SecurityFlags) {
  queryClient.setQueryData<ApiUser>(chatKeys.me, (me) => (me ? { ...me, ...patch } : me))
}

// Bật hoặc tắt xác minh thiết bị mới; tắt thì phải gửi kèm mật khẩu, lỗi để nơi gọi tự hiển thị
export function useDeviceVerificationMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: userApi.setDeviceVerification,
    onSuccess: (_data, { enable }) => patchMe(queryClient, { isDeviceVerificationEnabled: enable }),
  })
}

// Bật hoặc tắt cảnh báo đăng nhập; tắt thì phải gửi kèm mật khẩu
export function useLoginAlertMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: userApi.setLoginAlert,
    onSuccess: (_data, { enable }) => patchMe(queryClient, { isLoginAlertEnabled: enable }),
  })
}

// Gửi mã OTP tới email để bắt đầu bật 2FA
export function useStartTwoFactorMutation() {
  return useMutation({ mutationFn: authApi.enableTwoFactor })
}

// Xác nhận mã OTP để bật 2FA
export function useVerifyTwoFactorMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authApi.verifyTwoFactor,
    onSuccess: () => patchMe(queryClient, { is2FAEnabled: true }),
  })
}

// Tắt 2FA, phải gửi kèm mật khẩu hiện tại
export function useDisableTwoFactorMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authApi.disableTwoFactor,
    onSuccess: () => patchMe(queryClient, { is2FAEnabled: false }),
  })
}
