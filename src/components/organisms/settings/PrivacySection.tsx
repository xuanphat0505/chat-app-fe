import { Toggle } from '@/components/atoms'
import { SectionHeader, SettingRow } from '@/components/molecules'
import { usePrivacySettings } from '@/hooks/usePrivacySettings'
import type { PrivacySettings } from '@/types/privacy'
import { BlockedUsersSection } from './BlockedUsersSection'

interface PrivacyOption {
  key: keyof PrivacySettings
  title: string
  description: string
}

const PRIVACY_OPTIONS: PrivacyOption[] = [
  { key: 'showOnlineStatus', title: 'Trạng thái hoạt động', description: 'Cho mọi người thấy khi bạn đang online' },
  { key: 'showLastSeen', title: 'Lần cuối hoạt động', description: 'Cho mọi người thấy lần cuối bạn online' },
  { key: 'showReadReceipts', title: 'Xác nhận đã đọc', description: 'Cho người khác biết bạn đã đọc tin nhắn' },
]

// Nội dung mục quyền riêng tư: các công tắc về thông tin hiển thị với người khác và danh sách người đã chặn
export function PrivacySection() {
  const { settings, updateSetting } = usePrivacySettings()

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <SectionHeader title="Hiển thị với người khác" />
        {PRIVACY_OPTIONS.map((option) => (
          <SettingRow
            key={option.key}
            title={option.title}
            description={option.description}
            control={<Toggle label={option.title} checked={settings[option.key]} onChange={(checked) => updateSetting(option.key, checked)} />}
          />
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <SectionHeader title="Người đã chặn" />
        <BlockedUsersSection />
      </div>
    </div>
  )
}
