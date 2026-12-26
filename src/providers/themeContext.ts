import { createContext } from 'react'
import type { AccentId, ChatBackgroundId, Theme } from '@/types/theme'

export interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  accent: AccentId
  setAccent: (accent: AccentId) => void
  chatBackground: ChatBackgroundId
  setChatBackground: (background: ChatBackgroundId) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
