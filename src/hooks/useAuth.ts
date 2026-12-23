import { useContext } from 'react'
import { AuthContext } from '@/providers/authContext'

// Lấy người dùng hiện tại cùng hàm đăng nhập, đăng xuất, phải dùng bên trong AuthProvider
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth phải được dùng bên trong AuthProvider')
  return context
}
