// Khóa cache của Query cho phần chat, gom một chỗ để mọi nơi đọc và ghi cùng một khóa
export const chatKeys = {
  conversations: ['conversations'] as const,
  messages: (peerId: string) => ['messages', peerId] as const,
  peer: (peerId: string) => ['peer', peerId] as const,
}
