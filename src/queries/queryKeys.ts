// Khóa cache của Query cho phần chat, gom một chỗ để mọi nơi đọc và ghi cùng một khóa
export const chatKeys = {
  conversations: ['conversations'] as const,
  messages: (peerId: string) => ['messages', peerId] as const,
  search: (peerId: string, keyword: string) => ['search', peerId, keyword] as const,
  info: (peerId: string) => ['chatInfo', peerId] as const,
  me: ['me'] as const,
  contacts: ['contacts'] as const,
  peer: (peerId: string) => ['peer', peerId] as const,
  callHistory: ['callHistory'] as const,
  sessions: ['sessions'] as const,
}
