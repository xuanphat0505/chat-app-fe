import { Avatar, Button, Toggle } from '@/components/atoms'
import { SectionHeader, SettingRow } from '@/components/molecules'
import { usePrivacySettings } from '@/hooks/usePrivacySettings'
import { useBlockedUsersQuery } from '@/queries/useBlockedUsersQuery'
import { usePeerQuery } from '@/queries/usePeerQuery'
import { useToggleBlockMutation } from '@/queries/useToggleBlockMutation'
import type { PrivacySettings } from '@/types/privacy'

// Một người đã chặn: ảnh, tên và nút bỏ chặn; hồ sơ chưa tải xong thì chỉ hiện nút để vẫn bỏ chặn được
function BlockedUserRow({ userId }: { userId: string }) {
  const { data: peer } = usePeerQuery(userId)
  const unblock = useToggleBlockMutation(userId)

  return (
    <div className="flex items-center gap-3">
      <Avatar name={peer?.name ?? ''} src={peer?.avatarUrl} size="sm" />
      <p className="min-w-0 flex-1 truncate text-sm font-semibold text-emphasis">{peer?.name ?? 'Đang tải...'}</p>
      <Button size="sm" variant="outline" loading={unblock.isPending} onClick={() => unblock.mutate()}>
        Bỏ chặn
      </Button>
    </div>
  )
}

// Danh sách người đã chặn: liệt kê từng người kèm nút bỏ chặn
function BlockedUsersList() {
  const { data: blockedIds = [] } = useBlockedUsersQuery()

  if (blockedIds.length === 0) return <p className="text-sm text-text">Bạn chưa chặn ai</p>

  return (
    <div className="flex flex-col gap-3">
      {blockedIds.map((id) => (
        <BlockedUserRow key={id} userId={id} />
      ))}
    </div>
  )
}

interface PrivacyOption {
  key: keyof PrivacySettings
  title: string
  description: string
}

// Chưa có mục "Lần cuối hoạt động" vì server chưa ghi nhận thời điểm này nên công tắc sẽ không điều khiển gì
const PRIVACY_OPTIONS: PrivacyOption[] = [
  { key: 'showOnlineStatus', title: 'Trạng thái hoạt động', description: 'Cho bạn bè thấy khi bạn đang online; tắt thì bạn luôn hiện ngoại tuyến với họ' },
  { key: 'showReadReceipts', title: 'Xác nhận đã đọc', description: 'Cho người khác biết bạn đã đọc tin nhắn; tắt thì bạn cũng không thấy xác nhận đã đọc của họ' },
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
        <BlockedUsersList />
      </div>
    </div>
  )
}
