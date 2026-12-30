import { useCallback, useMemo } from 'react'
import { DEFAULT_PRIVACY } from '@/constants/app'
import { useMeQuery } from '@/queries/useMeQuery'
import { useUpdatePrivacyMutation } from '@/queries/useUpdatePrivacyMutation'
import type { PrivacySettings } from '@/types/privacy'

// Tùy chọn quyền riêng tư của chính mình: đọc từ hồ sơ trên server (cache dùng chung) nên giống nhau trên mọi thiết bị, đổi thì gửi lên server và cập nhật giao diện ngay
export function usePrivacySettings() {
  const { data: me } = useMeQuery()
  const { mutate } = useUpdatePrivacyMutation()

  const settings = useMemo<PrivacySettings>(() => ({ ...DEFAULT_PRIVACY, ...me?.privacy }), [me?.privacy])

  // Đổi một tùy chọn
  const updateSetting = useCallback((key: keyof PrivacySettings, value: boolean) => mutate({ [key]: value }), [mutate])

  return { settings, updateSetting }
}
