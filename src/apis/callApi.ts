import type { ApiCallRecord, CallConnection } from '@/types/call'
import { apiClient } from './client'
import { ENDPOINTS } from './endpoints'

// Các hàm gọi API cuộc gọi
export const callApi = {
  // Xin token vào phòng cuộc gọi đang diễn ra, server chỉ cấp cho người thuộc cuộc gọi đó
  async getToken(roomId: string): Promise<CallConnection> {
    const { data } = await apiClient.post<{ success: boolean; url: string; token: string }>(ENDPOINTS.call.token, { roomId })
    return { url: data.url, token: data.token }
  },
  // Lấy lịch sử cuộc gọi gần đây của người đang đăng nhập, mới nhất trước
  async getHistory() {
    const { data } = await apiClient.get<{ success: boolean; data: ApiCallRecord[] }>(ENDPOINTS.call.history)
    return data.data
  },
}
