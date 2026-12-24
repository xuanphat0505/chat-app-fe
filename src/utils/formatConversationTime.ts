// Hiện giờ:phút nếu tin trong hôm nay, ngược lại hiện ngày/tháng
export function formatConversationTime(isoDate: string): string {
  const date = new Date(isoDate)
  const isToday = date.toDateString() === new Date().toDateString()
  return isToday
    ? date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    : date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })
}
