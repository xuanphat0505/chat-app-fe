import { useEffect, useState, type ReactNode } from 'react'
import { refreshAccessToken } from '@/apis/client'
import { createSocket } from '@/socket/socketClient'
import { SocketContext } from './socketContext'

// Giữ một kết nối socket cho cả phiên đăng nhập: vào phòng riêng sau khi kết nối, token hết hạn thì làm mới rồi nối lại một lần
export function SocketProvider({ children }: { children: ReactNode }) {
  const [socket] = useState(createSocket)

  useEffect(() => {
    let hasRetried = false

    const handleConnect = () => {
      hasRetried = false
      socket.emit('join')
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
  }, [socket])

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
}
