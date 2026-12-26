import { useCallback, useState } from 'react'
import { STORAGE_KEYS } from '@/constants/app'
import type { PrivacySettings } from '@/types/privacy'

const DEFAULT_PRIVACY: PrivacySettings = { showReadReceipts: true, showOnlineStatus: true, showLastSeen: true }

// Đọc tùy chọn đã lưu, thiếu trường nào thì dùng giá trị mặc định của trường đó
function readPrivacy(): PrivacySettings {
  try {
    return { ...DEFAULT_PRIVACY, ...JSON.parse(localStorage.getItem(STORAGE_KEYS.privacy) ?? '{}') }
  } catch {
    return DEFAULT_PRIVACY
  }
}

// Tùy chọn quyền riêng tư; hiện mới lưu ở trình duyệt, chưa gửi lên server nên chưa có tác dụng với người khác
export function usePrivacySettings() {
  const [settings, setSettings] = useState<PrivacySettings>(readPrivacy)

  // Đổi một tùy chọn rồi lưu lại
  const updateSetting = useCallback((key: keyof PrivacySettings, value: boolean) => {
    setSettings((current) => {
      const next = { ...current, [key]: value }
      localStorage.setItem(STORAGE_KEYS.privacy, JSON.stringify(next))
      return next
    })
  }, [])

  return { settings, updateSetting }
}
