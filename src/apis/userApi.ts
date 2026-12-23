import type { ApiStatus, ApiUser, UpdateInfoPayload } from '@/types/auth'
import { apiClient } from './client'
import { ENDPOINTS } from './endpoints'

// Các hàm gọi API người dùng
export const userApi = {
  // Lấy hồ sơ của người đang đăng nhập, cần access token
  async getMe() {
    const { data } = await apiClient.get<{ success: boolean; data: ApiUser }>(ENDPOINTS.user.me)
    return data.data
  },
  // Đổi trạng thái hiện diện của người đang đăng nhập
  async changeStatus(status: ApiStatus) {
    await apiClient.put(ENDPOINTS.user.changeStatus, null, { params: { status } })
  },  // Cập nhật tên, địa điểm và slogan, trả về hồ sơ mới
  async updateInfo(payload: UpdateInfoPayload) {
    const { data } = await apiClient.put<{ success: boolean; data: ApiUser }>(ENDPOINTS.user.updateInfo, payload)
    return data.data
  },
  // Tải ảnh đại diện mới lên server, trả về đường dẫn ảnh
  async updateAvatar(file: File) {
    const body = new FormData()
    body.append('avatar', file)
    const { data } = await apiClient.put<{ success: boolean; data: { avatar: string } }>(ENDPOINTS.user.updateAvatar, body)
    return data.data.avatar
  },
}
