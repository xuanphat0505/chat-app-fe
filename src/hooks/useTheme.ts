import { useContext } from 'react'
import { ThemeContext } from '@/providers/themeContext'

// Lấy theme hiện tại và các hàm đổi theme, phải dùng bên trong ThemeProvider
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme phải được dùng bên trong ThemeProvider')
  return context
}
