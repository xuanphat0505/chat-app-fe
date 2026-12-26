import type { CallEndReason, CallFailReason } from '@/types/call'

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
