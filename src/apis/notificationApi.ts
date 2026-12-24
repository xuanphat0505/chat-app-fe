import type { ApiNotification } from '@/types/notification'
import { apiClient } from './client'
import { ENDPOINTS } from './endpoints'

// Các hàm gọi API thông báo
export const notificationApi = {
  // Lấy các thông báo mới nhất của người đang đăng nhập
  async getNotifications() {
    const { data } = await apiClient.get<{ success: boolean; data: ApiNotification[] }>(ENDPOINTS.notification.list)
    return data.data
  },
  // Đánh dấu tất cả đã đọc, trả về danh sách mới nhất
  async markAllRead() {
    const { data } = await apiClient.put<{ success: boolean; data: ApiNotification[] }>(ENDPOINTS.notification.readAll)
    return data.data
  },
}
