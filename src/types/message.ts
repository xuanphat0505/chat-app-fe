export interface MessageImage {
  src: string
  alt: string
}

export interface MessageFile {
  name: string
  size: string
}

// Nội dung tin nhắn thuộc một trong ba loại: văn bản, ảnh hoặc file
export type MessageContent =
  | { type: 'text'; text: string }
  | { type: 'images'; images: MessageImage[] }
  | { type: 'file'; file: MessageFile }

// Một tin nhắn trong cuộc trò chuyện
export type Message = MessageContent & {
  id: string
  senderId: string
  time: string
  seen?: boolean
}
