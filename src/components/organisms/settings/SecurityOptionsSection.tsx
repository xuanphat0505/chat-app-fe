import { message } from 'antd'
import { useState } from 'react'
import { Toggle } from '@/components/atoms'
import { PasswordConfirmModal, ProtectionMeter, SectionHeader, SettingRow } from '@/components/molecules'
import { useMeQuery } from '@/queries/useMeQuery'
import {
  useDeviceVerificationMutation,
  useDisableTwoFactorMutation,
  useLoginAlertMutation,
  useStartTwoFactorMutation,
} from '@/queries/useSecurityMutations'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { EnableTwoFactorModal } from './EnableTwoFactorModal'

// Số lớp bảo vệ đăng nhập mà người dùng có thể bật
const SECURITY_OPTION_COUNT = 3

// Tùy chọn bảo mật cần nhập lại mật khẩu khi tắt
type PasswordAction = 'twoFactor' | 'deviceVerification' | 'loginAlert'

// Nội dung hộp thoại nhập mật khẩu cho từng tùy chọn
const PASSWORD_PROMPTS: Record<PasswordAction, { title: string; description: string }> = {
  twoFactor: { title: 'Tắt xác thực hai lớp', description: 'Nhập mật khẩu để xác nhận. Các thiết bị tin cậy cũng sẽ bị xóa.' },
  deviceVerification: { title: 'Tắt xác minh thiết bị mới', description: 'Nhập mật khẩu để xác nhận. Các thiết bị tin cậy sẽ bị xóa.' },
  loginAlert: { title: 'Tắt cảnh báo đăng nhập', description: 'Nhập mật khẩu để xác nhận.' },
}

// Các tùy chọn bảo mật của tài khoản: bật thì có hiệu lực ngay, tắt phải nhập lại mật khẩu
export function SecurityOptionsSection() {
  const { data: me } = useMeQuery()
  const startTwoFactor = useStartTwoFactorMutation()
  const disableTwoFactor = useDisableTwoFactorMutation()
  const deviceVerification = useDeviceVerificationMutation()
  const loginAlert = useLoginAlertMutation()
  const [passwordAction, setPasswordAction] = useState<PasswordAction | null>(null)
  const [isOtpOpen, setIsOtpOpen] = useState(false)

  // Chạy một thao tác bật không cần mật khẩu, lỗi hiện bằng thông báo nhỏ
  const runEnable = async (action: () => Promise<unknown>) => {
    try {
      await action()
    } catch (err) {
      message.error(getErrorMessage(err))
    }
  }

  // Bật 2FA: server gửi mã tới email rồi mở hộp thoại nhập mã
  const handleTwoFactor = (checked: boolean) => {
    if (!checked) return setPasswordAction('twoFactor')
    runEnable(async () => {
      await startTwoFactor.mutateAsync()
      setIsOtpOpen(true)
    })
  }

  // Bật thì gọi ngay, tắt thì hỏi mật khẩu trước
  const handleSimpleToggle = (action: Exclude<PasswordAction, 'twoFactor'>, mutate: (enable: boolean) => Promise<unknown>) => (checked: boolean) => {
    if (!checked) return setPasswordAction(action)
    runEnable(() => mutate(true))
  }

  // Gửi thao tác tắt cùng mật khẩu đã nhập tới server
  const handlePasswordConfirm = async (password: string) => {
    if (passwordAction === 'twoFactor') await disableTwoFactor.mutateAsync(password)
    if (passwordAction === 'deviceVerification') await deviceVerification.mutateAsync({ enable: false, password })
    if (passwordAction === 'loginAlert') await loginAlert.mutateAsync({ enable: false, password })
    message.success('Đã cập nhật tùy chọn bảo mật')
  }

  const prompt = passwordAction ? PASSWORD_PROMPTS[passwordAction] : null
  const enabledCount = [me?.is2FAEnabled, me?.isDeviceVerificationEnabled, me?.isLoginAlertEnabled].filter(Boolean).length

  return (
    <div className="flex flex-col gap-3">
      <SectionHeader title="Bảo vệ đăng nhập" />
      {me && <ProtectionMeter enabled={enabledCount} total={SECURITY_OPTION_COUNT} />}
      <SettingRow
        title="Xác thực hai lớp"
        description="Yêu cầu mã gửi qua email mỗi lần đăng nhập"
        control={<Toggle label="Xác thực hai lớp" checked={me?.is2FAEnabled ?? false} loading={startTwoFactor.isPending} disabled={!me} onChange={handleTwoFactor} />}
      />
      <SettingRow
        title="Xác minh thiết bị mới"
        description="Yêu cầu mã qua email khi đăng nhập trên thiết bị lạ"
        control={
          <Toggle
            label="Xác minh thiết bị mới"
            checked={me?.isDeviceVerificationEnabled ?? false}
            loading={deviceVerification.isPending}
            disabled={!me}
            onChange={handleSimpleToggle('deviceVerification', (enable) => deviceVerification.mutateAsync({ enable }))}
          />
        }
      />
      <SettingRow
        title="Cảnh báo đăng nhập"
        description="Gửi email mỗi khi tài khoản được đăng nhập"
        control={
          <Toggle
            label="Cảnh báo đăng nhập"
            checked={me?.isLoginAlertEnabled ?? false}
            loading={loginAlert.isPending}
            disabled={!me}
            onChange={handleSimpleToggle('loginAlert', (enable) => loginAlert.mutateAsync({ enable }))}
          />
        }
      />
      <EnableTwoFactorModal open={isOtpOpen} onClose={() => setIsOtpOpen(false)} />
      <PasswordConfirmModal
        open={passwordAction !== null}
        title={prompt?.title ?? ''}
        description={prompt?.description ?? ''}
        confirmLabel="Tắt"
        onConfirm={handlePasswordConfirm}
        onClose={() => setPasswordAction(null)}
      />
    </div>
  )
}
