// Gom mọi hàm định dạng và mô tả dữ liệu thành chữ hiển thị: thời gian, thời lượng, tên viết tắt, mô tả tin và cuộc gọi
import type { CallEndReason, CallFailReason } from '@/types/call'
import type { Message } from '@/types/message'

// Hiện giờ:phút nếu tin trong hôm nay, ngược lại hiện ngày/tháng
export function formatConversationTime(isoDate: string): string {
  const date = new Date(isoDate)
  const isToday = date.toDateString() === new Date().toDateString()
  return isToday
    ? date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    : date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })
}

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

// Đổi số giây thành chuỗi mm:ss, từ một giờ trở lên thì có thêm giờ
export function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const pad = (value: number) => String(value).padStart(2, '0')
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`
}

// Giờ và phút của một tin nhắn, ví dụ 09:40
export function formatMessageTime(isoDate: string): string {
  return new Date(isoDate).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
}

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

// Đoán tên trình duyệt và hệ điều hành từ chuỗi user agent, ví dụ "Chrome trên Windows"; không nhận ra thì ghi "Thiết bị không xác định"
export function describeDevice(userAgent: string): string {
  const browser = [
    ['Edg/', 'Edge'],
    ['OPR/', 'Opera'],
    ['Firefox/', 'Firefox'],
    ['Chrome/', 'Chrome'],
    ['Safari/', 'Safari'],
  ].find(([marker]) => userAgent.includes(marker))?.[1]
  const system = [
    ['Windows', 'Windows'],
    ['Android', 'Android'],
    ['iPhone', 'iPhone'],
    ['iPad', 'iPad'],
    ['Mac OS', 'macOS'],
    ['Linux', 'Linux'],
  ].find(([marker]) => userAgent.includes(marker))?.[1]
  if (browser && system) return `${browser} trên ${system}`
  return browser ?? system ?? 'Thiết bị không xác định'
}

// Thiết bị di động (điện thoại, máy tính bảng) hay không, đoán từ user agent
export function isMobileDevice(userAgent: string): boolean {
  return /Android|iPhone|iPad|Mobile/i.test(userAgent)
}

// Một phiên dùng trong vòng bao lâu thì coi là đang hoạt động
const ACTIVE_WINDOW = 5 * MINUTE

// Mô tả hoạt động của một thiết bị: thiết bị này, đang hoạt động, hoặc lần dùng cuối
export function describeSessionActivity(lastUsedAt: string, isCurrent: boolean): string {
  if (isCurrent) return 'Thiết bị này'
  const isActive = Date.now() - new Date(lastUsedAt).getTime() < ACTIVE_WINDOW
  return isActive ? 'Đang hoạt động' : formatRelativeTime(lastUsedAt)
}

// Địa chỉ nội bộ của chính máy này (IPv4, IPv6), không có ý nghĩa với người dùng nên không hiển thị
export function isLoopbackIp(ip: string): boolean {
  return ip === '::1' || ip === '127.0.0.1' || ip === '::ffff:127.0.0.1'
}

// Bộ đổi mã quốc gia sang tên tiếng Việt, tạo một lần dùng lại
const regionNames = new Intl.DisplayNames(['vi'], { type: 'region' })

// Ghép thành phố và tên quốc gia thành "Hanoi, Việt Nam"; thiếu phần nào bỏ phần đó, không có gì thì trả chuỗi rỗng
export function describeLocation(city?: string, countryCode?: string): string {
  let country = ''
  if (countryCode) {
    try {
      country = regionNames.of(countryCode) ?? ''
    } catch {
      country = ''
    }
  }
  return [city, country].filter(Boolean).join(', ')
}

// Lấy tối đa hai chữ cái đầu của tên để làm avatar chữ
export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '?'
  if (words.length === 1) return words[0].charAt(0).toUpperCase()
  return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase()
}

// Mô tả ngắn một cuộc gọi để hiển thị trong danh sách hội thoại và khung chat
export function describeCall(call: { isVideo: boolean; status: 'missed' | 'ended' }): string {
  if (call.status === 'missed') return 'Cuộc gọi nhỡ'
  return call.isVideo ? 'Cuộc gọi video' : 'Cuộc gọi thoại'
}

// Câu thông báo khi cuộc gọi kết thúc không bình thường, chỉ người gọi cần biết kết quả; trả null khi không cần thông báo
export function describeEndNotice(reason: CallEndReason, isIncoming: boolean): string | null {
  if (isIncoming) return null
  if (reason === 'rejected') return 'Người kia đã từ chối cuộc gọi'
  if (reason === 'missed') return 'Người kia không trả lời'
  return null
}

// Câu thông báo khi không thể bắt đầu cuộc gọi
export function describeFailNotice(reason: CallFailReason): string {
  if (reason === 'busy') return 'Người kia đang trong cuộc gọi khác'
  if (reason === 'in_call') return 'Bạn đang trong một cuộc gọi khác'
  return 'Không thể gọi cho người này'
}

// Mô tả ngắn một tin để hiện ở thanh ghim: ưu tiên chữ, rồi đến loại tệp đính kèm
export function describeMessage(message: Message): string {
  if (message.text) return message.text
  if (message.kind === 'image') return 'Hình ảnh'
  if (message.kind === 'audio') return 'Tin nhắn thoại'
  if (message.kind === 'file') return 'Tệp đính kèm'
  return 'Tin nhắn'
}
