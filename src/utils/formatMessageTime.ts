// Giờ và phút của một tin nhắn, ví dụ 09:40
export function formatMessageTime(isoDate: string): string {
  return new Date(isoDate).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
}
