const MINUTE = 60
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

const formatter = new Intl.RelativeTimeFormat('vi', { numeric: 'auto' })

// Đổi mốc thời gian ISO thành chuỗi tương đối như "5 phút trước", quá 7 ngày thì hiện ngày tháng
export function formatRelativeTime(isoDate: string): string {
  const date = new Date(isoDate)
  const seconds = Math.round((date.getTime() - Date.now()) / 1000)
  const abs = Math.abs(seconds)
  if (abs < MINUTE) return 'Vừa xong'
  if (abs < HOUR) return formatter.format(Math.round(seconds / MINUTE), 'minute')
  if (abs < DAY) return formatter.format(Math.round(seconds / HOUR), 'hour')
  if (abs < 7 * DAY) return formatter.format(Math.round(seconds / DAY), 'day')
  return date.toLocaleDateString('vi-VN')
}
