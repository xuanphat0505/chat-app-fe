import type { User } from '@/types/user'

// Người dùng đang đăng nhập (giả)
export const MOCK_CURRENT_USER: User = { id: 'me', name: 'Adam Zampa', status: 'online' }

// Danh sách người dùng giả để dựng giao diện
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Marguerite Campbell', status: 'online' },
  { id: 'u2', name: 'Katrina Winters', status: 'offline' },
  { id: 'u3', name: 'Miranda Valentine', status: 'away' },
  { id: 'u4', name: 'Dean Vargas', status: 'online' },
  { id: 'u5', name: 'Tonia Clay', status: 'online' },
  { id: 'u6', name: 'Hendrix Martin', status: 'offline' },
]
