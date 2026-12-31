import type { ApiStatus, ApiUser, UpdateInfoPayload } from '@/types/auth'
import type { ApiChatInfo } from '@/types/chatInfo'
import type { ApiSearchedUser } from '@/types/contact'
import type { PrivacySettings } from '@/types/privacy'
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
  },
  // Bật hoặc tắt xác minh thiết bị mới, tắt thì phải gửi kèm mật khẩu hiện tại
  async setDeviceVerification(payload: { enable: boolean; password?: string }) {
    await apiClient.post(ENDPOINTS.user.deviceVerification, payload)
  },
  // Bật hoặc tắt cảnh báo đăng nhập, tắt thì phải gửi kèm mật khẩu hiện tại
  async setLoginAlert(payload: { enable: boolean; password?: string }) {
    await apiClient.post(ENDPOINTS.user.loginAlert, payload)
  },
  // Cập nhật từng khóa quyền riêng tư, trả về quyền riêng tư đầy đủ sau khi lưu
  async updatePrivacy(patch: Partial<PrivacySettings>) {
    const { data } = await apiClient.put<{ success: boolean; data: PrivacySettings }>(ENDPOINTS.user.privacy, patch)
    return data.data
  },
  // Cập nhật tên, địa điểm và slogan, trả về hồ sơ mới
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
  },  // Lấy thông tin hội thoại với một liên hệ: hồ sơ, có bị họ chặn không và các tệp đã chia sẻ
  async getChatInfo(userId: string) {
    const { data } = await apiClient.get<{ success: boolean; data: ApiChatInfo }>(ENDPOINTS.user.receiver(userId))
    return data.data
  },
  // Lấy hồ sơ của một người trong danh bạ
  async getContactProfile(userId: string) {
    const { data } = await apiClient.get<{ success: boolean; data: { receiver: ApiUser } }>(ENDPOINTS.user.receiver(userId))
    return data.data.receiver
  },
  // Chặn hoặc bỏ chặn một người, trả về true nếu giờ đang chặn
  async toggleBlock(userId: string) {
    const { data } = await apiClient.put<{ success: boolean; blocked: boolean }>(ENDPOINTS.user.block(userId))
    return data.blocked
  },  // Đặt lại mã kết bạn của mình, trả về mã mới
  async regenerateCode() {
    const { data } = await apiClient.post<{ success: boolean; data: { code: string } }>(ENDPOINTS.user.regenerateCode)
    return data.data.code
  },  // Tìm người dùng khác theo tên, từ khóa phải đủ độ dài tối thiểu
  async searchUsers(keyword: string) {
    const { data } = await apiClient.get<{ success: boolean; data: ApiSearchedUser[] }>(ENDPOINTS.user.search, { params: { keyword } })
    return data.data
  },
}
