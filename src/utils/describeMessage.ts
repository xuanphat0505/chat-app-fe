import type { Message } from '@/types/message'

// Mô tả ngắn một tin để hiện ở thanh ghim: ưu tiên chữ, rồi đến loại tệp đính kèm
export function describeMessage(message: Message): string {
  if (message.text) return message.text
  if (message.kind === 'image') return 'Hình ảnh'
  if (message.kind === 'file') return 'Tệp đính kèm'
  return 'Tin nhắn'
}
