import { useContext } from 'react'
import { SocketContext } from '@/providers/socketContext'

// Lấy kết nối socket dùng chung, null khi chưa có SocketProvider
export function useSocket() {
  return useContext(SocketContext)
}
