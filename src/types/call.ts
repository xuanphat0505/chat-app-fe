import type { ApiChatUser } from './conversation'
import type { User } from './user'

// Giai đoạn của cuộc gọi: người gọi đang chờ, người nhận đang đổ chuông, hoặc cả hai đang ở trong phòng
export type CallPhase = 'calling' | 'ringing' | 'inCall'

// Người ở đầu bên kia của cuộc gọi
export type CallPeer = Pick<User, 'id' | 'name' | 'avatarUrl'>

// Thông tin để vào phòng LiveKit: địa chỉ máy chủ và token ngắn hạn do server cấp
export interface CallConnection {
  url: string
  token: string
}

// Cuộc gọi đang diễn ra của người dùng, chỉ có tối đa một cuộc
export interface CallSession {
  phase: CallPhase
  peer: CallPeer
  isVideo: boolean
  isIncoming: boolean
  roomId?: string
  connection?: CallConnection
}

// Lý do cuộc gọi kết thúc do server báo
export type CallEndReason = 'ended' | 'missed' | 'cancelled' | 'rejected'

// Lý do không thể bắt đầu cuộc gọi do server báo
export type CallFailReason = 'unavailable' | 'busy' | 'in_call'

// Sự kiện callUser: có người gọi đến
export interface ApiIncomingCall {
  from: Pick<ApiChatUser, '_id' | 'username' | 'avatar'>
  roomId: string
  isVideo: boolean
}

// Một dòng lịch sử cuộc gọi do server trả về
export interface ApiCallRecord {
  _id: string
  senderId: Pick<ApiChatUser, '_id' | 'username' | 'avatar'>
  receiverId: Pick<ApiChatUser, '_id' | 'username' | 'avatar'>
  callData: { isVideo: boolean; status: 'missed' | 'ended'; duration: number }
  createdAt: string
}

// Một dòng lịch sử cuộc gọi đã đổi sang kiểu giao diện, tính theo góc nhìn của người dùng hiện tại
export interface CallRecord {
  id: string
  peer: CallPeer
  direction: 'incoming' | 'outgoing' | 'missed'
  isVideo: boolean
  durationSec: number
  createdAt: string
}
