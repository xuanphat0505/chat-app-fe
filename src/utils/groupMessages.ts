import type { Message } from '@/types/message'

// Một tin nhắn kèm thông tin cụm: có hiện dòng người gửi hay không
export interface MessageEntry {
  message: Message
  isClusterEnd: boolean
}

// Các tin trong cùng một ngày
export interface MessageDayGroup {
  dayKey: string
  entries: MessageEntry[]
}

// Khóa ngày theo giờ địa phương, dùng để tách nhóm
function toDayKey(isoDate: string): string {
  return new Date(isoDate).toDateString()
}

// Chia tin nhắn đã sắp từ cũ đến mới theo ngày, đánh dấu tin cuối của mỗi cụm cùng người gửi liên tiếp
export function groupMessagesByDay(messages: Message[]): MessageDayGroup[] {
  const groups: MessageDayGroup[] = []
  messages.forEach((message, index) => {
    const dayKey = toDayKey(message.createdAt)
    const next = messages[index + 1]
    const isClusterEnd = !next || next.senderId !== message.senderId || toDayKey(next.createdAt) !== dayKey
    const last = groups[groups.length - 1]
    if (last?.dayKey === dayKey) last.entries.push({ message, isClusterEnd })
    else groups.push({ dayKey, entries: [{ message, isClusterEnd }] })
  })
  return groups
}
