import type { ApiCallRecord, CallRecord } from '@/types/call'

// Đổi một dòng lịch sử cuộc gọi sang góc nhìn của mình: người còn lại, hướng gọi, và nhỡ chỉ tính cho cuộc gọi đến chưa nghe máy
export function mapCallRecord(record: ApiCallRecord, myId: string): CallRecord {
  const isOutgoing = record.senderId._id === myId
  const other = isOutgoing ? record.receiverId : record.senderId
  const isMissedIncoming = !isOutgoing && record.callData.status === 'missed'

  return {
    id: record._id,
    peer: { id: other._id, name: other.username, avatarUrl: other.avatar },
    direction: isMissedIncoming ? 'missed' : isOutgoing ? 'outgoing' : 'incoming',
    isVideo: record.callData.isVideo,
    durationSec: record.callData.duration,
    createdAt: record.createdAt,
  }
}
