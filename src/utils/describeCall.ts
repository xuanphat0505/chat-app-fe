// Mô tả ngắn một cuộc gọi để hiển thị trong danh sách hội thoại và khung chat
export function describeCall(call: { isVideo: boolean; status: 'missed' | 'ended' }): string {
  if (call.status === 'missed') return 'Cuộc gọi nhỡ'
  return call.isVideo ? 'Cuộc gọi video' : 'Cuộc gọi thoại'
}
