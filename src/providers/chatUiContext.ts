import { createContext } from 'react'

export interface ChatUiContextValue {
  activePeerId: string | null
  openConversation: (peerId: string) => void
  typingPeerIds: string[]
  setPeerTyping: (peerId: string, isTyping: boolean) => void
}

export const ChatUiContext = createContext<ChatUiContextValue | null>(null)
