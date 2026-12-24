import { useCallback, useEffect, useRef } from 'react'
import { SOCKET_EMIT } from '@/constants/socketEvents'
import { useSocket } from './useSocket'

// Khoảng tối thiểu giữa hai lần báo đang gõ và thời gian ngừng gõ để tự báo dừng (ms)
const TYPING_THROTTLE_MS = 2000
const TYPING_IDLE_MS = 3000

// Báo cho người đối diện biết mình đang gõ có điều tiết, tự báo dừng sau khi ngừng gõ, đổi hội thoại hoặc thoát thì báo dừng ngay
export function useTypingEmitter(peerId: string) {
  const socket = useSocket()
  const isTypingRef = useRef(false)
  const lastEmitRef = useRef(0)
  const idleTimerRef = useRef<number | undefined>(undefined)

  // Báo dừng gõ nếu trước đó đã báo đang gõ
  const stopTyping = useCallback(() => {
    window.clearTimeout(idleTimerRef.current)
    if (!isTypingRef.current) return
    isTypingRef.current = false
    socket?.emit(SOCKET_EMIT.stopTyping, { receiverId: peerId })
  }, [socket, peerId])

  // Gọi mỗi khi người dùng gõ: báo đang gõ (không quá thường xuyên) và đặt lại bộ đếm ngừng gõ
  const notifyTyping = useCallback(() => {
    if (!socket) return
    const now = Date.now()
    if (!isTypingRef.current || now - lastEmitRef.current > TYPING_THROTTLE_MS) {
      socket.emit(SOCKET_EMIT.typing, { receiverId: peerId })
      lastEmitRef.current = now
      isTypingRef.current = true
    }
    window.clearTimeout(idleTimerRef.current)
    idleTimerRef.current = window.setTimeout(stopTyping, TYPING_IDLE_MS)
  }, [socket, peerId, stopTyping])

  useEffect(() => stopTyping, [stopTyping])

  return { notifyTyping, stopTyping }
}
