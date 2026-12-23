import type { ApiUser } from '@/types/auth'
import { apiClient } from './client'
import { ENDPOINTS } from './endpoints'

// Các hàm gọi API người dùng
export const userApi = {
  // Lấy hồ sơ của người đang đăng nhập, cần access token
  async getMe() {
    const { data } = await apiClient.get<{ success: boolean; data: ApiUser }>(ENDPOINTS.user.me)
    return data.data
  },
}
