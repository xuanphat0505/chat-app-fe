import type { ApiUser } from './auth'

// Một tệp đã chia sẻ trong hội thoại do GET /user/receiver/:id trả về
export interface ApiSharedFile {
  originalName: string
  fileUrl: string
  type: 'image' | 'file' | 'audio'
  sizeMB: number
  messageId: string
  createdAt: string
}

// Thông tin hội thoại với một người: hồ sơ, người kia có chặn mình không và các tệp đã chia sẻ
export interface ApiChatInfo {
  receiver: ApiUser
  isBlockedByReceiver: boolean
  files: ApiSharedFile[]
}

// Tệp đã chia sẻ dùng trong giao diện
export interface SharedFile {
  key: string
  url: string
  name: string
  sizeMB: number
}

// Thông tin hội thoại đã đổi sang kiểu giao diện, ảnh và tệp thường tách riêng
export interface ChatInfo {
  isBlockedByReceiver: boolean
  images: SharedFile[]
  files: SharedFile[]
}
