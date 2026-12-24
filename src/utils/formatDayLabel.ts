// Nhãn ngày cho dòng phân cách: Hôm nay, Hôm qua hoặc ngày đầy đủ
export function formatDayLabel(isoDate: string): string {
  const date = new Date(isoDate)
  const today = new Date()
  const yesterday = new Date()
  yesterday.setDate(today.getDate() - 1)
  if (date.toDateString() === today.toDateString()) return 'Hôm nay'
  if (date.toDateString() === yesterday.toDateString()) return 'Hôm qua'
  return date.toLocaleDateString('vi-VN')
}
