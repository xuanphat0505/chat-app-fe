import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ChatUiContext } from './chatUiContext'

// Nếu không nhận được tín hiệu dừng thì tự coi là đã dừng gõ sau thời gian này (ms)
const TYPING_EXPIRE_MS = 6000

// Giữ trạng thái chỉ có ở client của chat: đang mở hội thoại với ai và những ai đang gõ
export function ChatUiProvider({ children }: { children: ReactNode }) {
  const [activePeerId, setActivePeerId] = useState<string | null>(null)
  const [typingPeerIds, setTypingPeerIds] = useState<string[]>([])
  const timersRef = useRef(new Map<string, number>())

  // Bỏ một người khỏi danh sách đang gõ
  const removeTyping = useCallback((peerId: string) => {
    setTypingPeerIds((current) => (current.includes(peerId) ? current.filter((id) => id !== peerId) : current))
  }, [])

  // Bật hoặc tắt trạng thái đang gõ của một người, bật thì tự tắt sau một lúc phòng khi mất tín hiệu dừng
  const setPeerTyping = useCallback(
    (peerId: string, isTyping: boolean) => {
      const timers = timersRef.current
      window.clearTimeout(timers.get(peerId))
      timers.delete(peerId)
      if (!isTyping) return removeTyping(peerId)
      timers.set(peerId, window.setTimeout(() => removeTyping(peerId), TYPING_EXPIRE_MS))
      setTypingPeerIds((current) => (current.includes(peerId) ? current : [...current, peerId]))
    },
    [removeTyping],
  )

  useEffect(() => {
    const timers = timersRef.current
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [])

  const value = useMemo(() => ({ activePeerId, openConversation: setActivePeerId, typingPeerIds, setPeerTyping }), [activePeerId, typingPeerIds, setPeerTyping])
  return <ChatUiContext.Provider value={value}>{children}</ChatUiContext.Provider>
}
