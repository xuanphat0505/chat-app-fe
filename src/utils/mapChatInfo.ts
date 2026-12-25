import type { ApiChatInfo, ChatInfo } from '@/types/chatInfo'

// Đổi thông tin hội thoại từ API sang kiểu giao diện, tách ảnh và tệp thường
export function mapChatInfo(info: ApiChatInfo): ChatInfo {
  const shared = info.files.map((file, index) => ({
    isImage: file.type === 'image',
    file: { key: `${file.messageId}-${index}`, url: file.fileUrl, name: file.originalName, sizeMB: file.sizeMB },
  }))
  return {
    isBlockedByReceiver: info.isBlockedByReceiver,
    images: shared.filter((item) => item.isImage).map((item) => item.file),
    files: shared.filter((item) => !item.isImage).map((item) => item.file),
  }
}
