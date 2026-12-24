import { useContext, useEffect, useRef } from 'react'
import { SocketContext } from '@/providers/socketContext'

// Lắng nghe một sự kiện socket trong suốt vòng đời component, luôn gọi bản handler mới nhất mà không phải đăng ký lại
export function useSocketEvent<T = unknown>(event: string, handler: (payload: T) => void) {
  const socket = useContext(SocketContext)
  const handlerRef = useRef(handler)

  useEffect(() => {
    handlerRef.current = handler
  })

  useEffect(() => {
    if (!socket) return
    const listener = (payload: T) => handlerRef.current(payload)
    socket.on(event, listener)
    return () => {
      socket.off(event, listener)
    }
  }, [socket, event])
}
