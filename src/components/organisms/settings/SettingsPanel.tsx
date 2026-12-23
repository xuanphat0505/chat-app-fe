import { SectionHeader } from '@/components/molecules'
import { ChangePasswordForm } from './ChangePasswordForm'

// Panel cài đặt ở cột giữa, hiện mới có phần đổi mật khẩu
export function SettingsPanel() {
  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto p-6">
      <SectionHeader title="Đổi mật khẩu" />
      <ChangePasswordForm />
    </div>
  )
}
