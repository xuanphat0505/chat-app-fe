import type { Conversation } from '@/types/conversation'
import { MOCK_USERS } from './users'

// Danh sách cuộc trò chuyện giả, hai người đầu được ghim
export const MOCK_CONVERSATIONS: Conversation[] = MOCK_USERS.map((peer, index) => ({
  id: `c${index + 1}`,
  peer,
  unreadCount: index === 0 ? 3 : index === 3 ? 5 : 0,
  pinned: index < 2,
}))
