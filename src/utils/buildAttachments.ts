import { MAX_ATTACHMENTS, MAX_ATTACHMENT_MB } from '@/constants/chat'
import type { PendingAttachment } from '@/types/message'

const BYTES_PER_MB = 1024 * 1024

// Chọn các tệp hợp lệ để thêm vào danh sách đính kèm (tạo link xem trước cho ảnh) và trả về lỗi đầu tiên gặp phải nếu có tệp bị từ chối
export function buildAttachments(current: PendingAttachment[], incoming: File[]): { accepted: PendingAttachment[]; error: string | null } {
  const accepted: PendingAttachment[] = []
  let error: string | null = null

  for (const file of incoming) {
    if (current.length + accepted.length >= MAX_ATTACHMENTS) {
      error = `Chỉ được đính kèm tối đa ${MAX_ATTACHMENTS} tệp`
      break
    }
    if (file.size > MAX_ATTACHMENT_MB * BYTES_PER_MB) {
      error ??= `"${file.name}" vượt quá ${MAX_ATTACHMENT_MB} MB`
      continue
    }
    accepted.push({ file, previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined })
  }
  return { accepted, error }
}
