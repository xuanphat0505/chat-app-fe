import type { ApiContactGroup } from '@/types/contact'
import { apiClient } from './client'
import { ENDPOINTS } from './endpoints'

// Các hàm gọi API danh bạ
export const contactApi = {
  // Lấy danh bạ đã nhóm theo chữ cái
  async getContacts() {
    const { data } = await apiClient.get<{ success: boolean; data: ApiContactGroup[] }>(ENDPOINTS.contact.list)
    return data.data
  },
  // Gửi lời mời kết bạn bằng mã người dùng
  async addContact(code: string) {
    await apiClient.post(ENDPOINTS.contact.add, { code })
  },
  // Xóa liên hệ ở cả hai phía, trả về danh bạ mới
  async removeContact(contactId: string) {
    const { data } = await apiClient.delete<{ success: boolean; data: ApiContactGroup[] }>(ENDPOINTS.contact.remove(contactId))
    return data.data
  },  // Gửi lời mời kết bạn tới người được chọn từ kết quả tìm kiếm
  async addContactById(receiverId: string) {
    await apiClient.post(ENDPOINTS.contact.add, { receiverId })
  },
  // Chấp nhận hoặc từ chối lời mời kết bạn theo id thông báo
  async respondToRequest(notificationId: string, accept: boolean) {
    await apiClient.post(ENDPOINTS.contact.response, { notificationId, status: accept ? 'success' : 'denied' })
  },
}
