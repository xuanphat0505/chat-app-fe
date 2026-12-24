import { io, type Socket } from 'socket.io-client'
import { getAccessToken } from '@/apis/client'
import { SOCKET_URL } from '@/apis/endpoints'

// Tạo kết nối socket chưa mở, token được đọc lại mỗi lần kết nối để dùng token mới nhất sau khi làm mới
export function createSocket(): Socket {
  return io(SOCKET_URL, {
    autoConnect: false,
    withCredentials: true,
    auth: (callback) => callback({ token: getAccessToken() }),
  })
}
