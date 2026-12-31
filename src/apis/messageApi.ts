import type { ApiRecentChat } from '@/types/conversation'
import type { ApiMessage, ApiMessagesResponse, ApiSearchResult } from '@/types/message'
import { apiClient } from './client'
import { ENDPOINTS } from './endpoints'

// Số tin nhắn mỗi trang lịch sử
export const MESSAGES_PAGE_SIZE = 30

// Đóng gói văn bản và tệp thành multipart, các tệp dùng chung field files như server mong đợi
function buildFormData({ text, files, durationSec, waveform }: { text: string; files: File[]; durationSec?: number; waveform?: number[] }) {
  const form = new FormData()
  if (text) form.append('content', text)
  if (durationSec !== undefined) form.append('durationSec', String(durationSec))
  if (waveform?.length) form.append('waveform', JSON.stringify(waveform))
  files.forEach((file) => form.append('files', file))
  return form
}

// Các hàm gọi API tin nhắn
export const messageApi = {
  // Lấy danh sách hội thoại gần đây, mỗi dòng là tin nhắn cuối cùng
  async getRecent() {
    const { data } = await apiClient.get<{ success: boolean; data: ApiRecentChat[] }>(ENDPOINTS.message.recent)
    return data.data
  },
  // Lấy một trang lịch sử, trang 1 là các tin mới nhất, trong trang tin xếp từ cũ đến mới
  async getHistory(peerId: string, page: number) {
    const { data } = await apiClient.get<ApiMessagesResponse>(ENDPOINTS.message.history(peerId), { params: { page, limit: MESSAGES_PAGE_SIZE } })
    return data
  },
  // Đánh dấu mọi tin chưa đọc của người này gửi cho mình là đã đọc
  async markRead(peerId: string) {
    await apiClient.put(ENDPOINTS.message.read(peerId))
  },
  // Tìm tin có chứa từ khóa trong hội thoại, kết quả từ mới đến cũ
  async search(peerId: string, keyword: string) {
    const { data } = await apiClient.post<{ messages: ApiSearchResult[] }>(ENDPOINTS.message.search(peerId), { keyword })
    return data.messages
  },
  // Thả cảm xúc vào tin, icon rỗng là gỡ cảm xúc của mình, trả về toàn bộ cảm xúc của tin sau khi cập nhật
  async react(messageId: string, icon: string) {
    const { data } = await apiClient.put<{ data: Pick<ApiMessage, 'emoji'> }>(ENDPOINTS.message.react(messageId), { icon })
    return data.data.emoji
  },
  // Bật hoặc bỏ ghim tin, trả về trạng thái ghim mới
  async togglePin(messageId: string) {
    const { data } = await apiClient.post<{ data: { isPinned: boolean } }>(ENDPOINTS.message.pin(messageId))
    return data.data.isPinned
  },
  // Thu hồi tin của mình với cả hai bên
  async revokeForBoth(messageId: string) {
    await apiClient.post(ENDPOINTS.message.revokeBoth(messageId))
  },
  // Ẩn tin chỉ ở phía mình
  async hideForSelf(messageId: string) {
    await apiClient.post(ENDPOINTS.message.hideForSelf(messageId))
  },
  // Gửi tin nhắn gồm văn bản và/hoặc tệp, có tệp thì gửi dạng multipart và báo tiến trình tải lên theo phần trăm
  async send(peerId: string, payload: { text: string; files: File[]; durationSec?: number; waveform?: number[] }, onProgress?: (percent: number) => void) {
    const body = payload.files.length > 0 ? buildFormData(payload) : { content: payload.text }
    const { data } = await apiClient.post<{ success: boolean; data: ApiMessage }>(ENDPOINTS.message.send(peerId), body, {
      onUploadProgress: (event) => event.progress !== undefined && onProgress?.(Math.round(event.progress * 100)),
    })
    return data.data
  },
}
