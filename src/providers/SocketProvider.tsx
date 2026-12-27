import { useEffect, useState, type ReactNode } from 'react'
import { refreshAccessToken } from '@/apis/client'
import { useAuth } from '@/hooks/useAuth'
import { createSocket } from '@/socket/socketClient'
import type { ApiStatus } from '@/types/auth'
import { toUserStatus } from '@/utils/mappers'
import { SocketContext } from './socketContext'

// Giữ một kết nối socket cho cả phiên đăng nhập: vào phòng riêng sau khi kết nối, token hết hạn thì làm mới rồi nối lại một lần
export function SocketProvider({ children }: { children: ReactNode }) {
  const [socket] = useState(createSocket)
  const { syncStatus } = useAuth()

  useEffect(() => {
    let hasRetried = false

    const handleConnect = () => {
      hasRetried = false
      // Server trả lại trạng thái đã đặt, dùng để hiển thị trạng thái của mình khớp với bạn bè thấy
      socket.emit('join', (reply?: { status?: ApiStatus; preference?: ApiStatus }) => {
        const chosen = reply?.preference ?? reply?.status
        if (chosen) syncStatus(toUserStatus(chosen))
      })
    }
    const handleConnectError = (error: Error) => {
      if (error.message !== 'Unauthorized' || hasRetried) return
      hasRetried = true
      refreshAccessToken()
        .then(() => socket.connect())
        .catch(() => undefined)
    }

    socket.on('connect', handleConnect)
    socket.on('connect_error', handleConnectError)
    socket.connect()
    return () => {
      socket.off('connect', handleConnect)
      socket.off('connect_error', handleConnectError)
      socket.disconnect()
    }
  }, [socket, syncStatus])

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
}
