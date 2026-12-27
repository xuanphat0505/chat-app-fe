import { useAuth } from './useAuth'

// Người dùng đang ở chế độ Bận (không làm phiền): các nơi dùng hook này bỏ toast và âm thanh thông báo, dữ liệu vẫn được lưu bình thường
export function useDoNotDisturb(): boolean {
  return useAuth().user?.status === 'away'
}
