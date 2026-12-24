import { useContext } from 'react'
import { ChatUiContext } from '@/providers/chatUiContext'

// Lấy hội thoại đang mở và hàm mở hội thoại, phải dùng bên trong ChatUiProvider
export function useChatUi() {
  const context = useContext(ChatUiContext)
  if (!context) throw new Error('useChatUi phải được dùng bên trong ChatUiProvider')
  return context
}
