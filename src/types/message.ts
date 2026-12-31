// Tệp đính kèm của một tin nhắn
export interface MessageFile {
  url: string
  name: string
  sizeMB: number
  kind: 'image' | 'file' | 'audio'
  // Thời lượng tin thoại tính bằng giây, chỉ có ở tệp âm thanh
  durationSec?: number
  // Các cột sóng âm 0 đến 100 để vẽ hình sóng, tin cũ không có thì dùng sóng mặc định
  waveform?: number[]
}

export type MessageKind = 'text' | 'image' | 'file' | 'audio' | 'call'

// Cảm xúc một người đã thả vào tin nhắn
export interface MessageReaction {
  icon: string
  userId: string
}

// Một tin nhắn trong cuộc trò chuyện
export interface Message {
  id: string
  senderId: string
  kind: MessageKind
  text?: string
  files: MessageFile[]
  call?: { isVideo: boolean; status: 'missed' | 'ended'; durationSec: number }
  createdAt: string
  isRead: boolean
  isRevoked: boolean
  isPinned: boolean
  reactions: MessageReaction[]
  // Chỉ có ở tin đang gửi hoặc gửi lỗi, tin đã lưu trên server thì không có
  localStatus?: 'sending' | 'failed'
  // Tiến trình tải lên (0-100) và các tệp gốc để gửi lại khi lỗi, chỉ có ở tin gửi từ máy này
  uploadProgress?: number
  localFiles?: File[]
}

// Tệp người dùng vừa chọn và chưa gửi, ảnh có link xem trước tạm
export interface PendingAttachment {
  file: File
  previewUrl?: string
  // Thời lượng giây của bản ghi âm do client đếm, chỉ có ở tin thoại
  durationSec?: number
  waveform?: number[]
}

// Một trang lịch sử tin nhắn, đã đổi sang kiểu giao diện, tin sắp xếp từ cũ đến mới
export interface MessagesPage {
  page: number
  hasMore: boolean
  messages: Message[]
}

// Tin nhắn do server trả về, các trường ngoài danh sách bắt buộc có thể thiếu ở phản hồi gửi tin
export interface ApiMessage {
  _id: string
  senderId: { _id: string }
  type: MessageKind
  content?: string | null
  files?: { originalName: string; fileUrl: string; type: 'image' | 'file' | 'audio'; sizeMB: number; durationSec?: number; waveform?: number[] }[]
  callData?: { isVideo: boolean; status: 'missed' | 'ended'; duration: number }
  isRead?: boolean
  isRevoked?: boolean
  isPinned?: boolean
  emoji?: { icon: string; userId: { _id: string } }[]
  createdAt: string
}

// Một tin khớp từ khóa do server trả về, nội dung đã giải mã
export interface ApiSearchResult {
  _id: string
  senderId: string
  content: string
  createdAt: string
}

// Phản hồi phân trang của lịch sử tin nhắn
export interface ApiMessagesResponse {
  data: ApiMessage[]
  pagination: { page: number; hasMore: boolean }
}
