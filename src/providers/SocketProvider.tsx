import { isAxiosError } from 'axios'
import { useEffect, useState, type ReactNode } from 'react'
import { refreshAccessToken } from '@/apis/client'
import { SOCKET_EVENTS } from '@/constants/socketEvents'
import { useAuth } from '@/hooks/useAuth'
import { createSocket } from '@/socket/socketClient'
import type { ApiStatus } from '@/types/auth'
import { toUserStatus } from '@/utils/mappers'
import { SocketContext } from './socketContext'

// Giữ một kết nối socket cho cả phiên đăng nhập: vào phòng riêng sau khi kết nối, token hết hạn thì làm mới rồi nối lại một lần, phiên bị thu hồi thì đăng xuất ở client
export function SocketProvider({ children }: { children: ReactNode }) {
  const [socket] = useState(createSocket)
  const { syncStatus, expireSession } = useAuth()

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
        .catch((refreshError) => {
          // Server từ chối làm mới tức là phiên đã bị thu hồi, lỗi mạng thì giữ nguyên để thử lại sau
          if (isAxiosError(refreshError) && refreshError.response?.status === 401) expireSession()
        })
    }

    socket.on('connect', handleConnect)
    socket.on('connect_error', handleConnectError)
    socket.on(SOCKET_EVENTS.sessionRevoked, expireSession)
    socket.connect()
    return () => {
      socket.off('connect', handleConnect)
      socket.off('connect_error', handleConnectError)
      socket.off(SOCKET_EVENTS.sessionRevoked, expireSession)
      socket.disconnect()
    }
  }, [socket, syncStatus, expireSession])

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
}
