import { STORAGE_KEYS } from '@/constants/app'

// Lấy mã thiết bị đã lưu, chưa có thì tạo mới để server nhận diện thiết bị tin cậy
export function getDeviceId(): string {
  const stored = localStorage.getItem(STORAGE_KEYS.deviceId)
  if (stored) return stored
  const created = crypto.randomUUID()
  localStorage.setItem(STORAGE_KEYS.deviceId, created)
  return created
}
