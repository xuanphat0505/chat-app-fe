import { StyleProvider } from '@ant-design/cssinjs'
import { ConfigProvider } from 'antd'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ACCENT_IDS, CHAT_BACKGROUND_IDS, STORAGE_KEYS } from '@/constants/app'
import { ACCENT_OPTIONS } from '@/constants/appearanceOptions'
import { getAntdTheme } from '@/theme/antdTheme'
import type { AccentId, ChatBackgroundId, Theme } from '@/types/theme'
import { applyAccent } from '@/utils/applyAccent'
import { ThemeContext } from './themeContext'

// Đọc theme đã lưu, nếu chưa có thì theo cài đặt màu của hệ điều hành
function getInitialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEYS.theme)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

// Đọc một lựa chọn đã lưu, giá trị lạ hoặc chưa có thì dùng lựa chọn đầu tiên trong danh sách
function readChoice<T extends string>(key: string, allowed: readonly T[]): T {
  const saved = localStorage.getItem(key)
  return allowed.find((item) => item === saved) ?? allowed[0]
}

// Giữ trạng thái giao diện dùng chung: theme sáng tối, màu chủ đạo và hình nền chat, lưu localStorage và đồng bộ cho antd
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [accent, setAccent] = useState<AccentId>(() => readChoice(STORAGE_KEYS.accent, ACCENT_IDS))
  const [chatBackground, setChatBackground] = useState<ChatBackgroundId>(() => readChoice(STORAGE_KEYS.chatBackground, CHAT_BACKGROUND_IDS))
  const accentOption = ACCENT_OPTIONS.find((option) => option.id === accent) ?? ACCENT_OPTIONS[0]

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem(STORAGE_KEYS.theme, theme)
  }, [theme])

  useEffect(() => {
    applyAccent(accentOption, theme)
    localStorage.setItem(STORAGE_KEYS.accent, accent)
  }, [accentOption, accent, theme])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.chatBackground, chatBackground)
  }, [chatBackground])

  // Chuyển qua lại giữa light và dark
  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  const value = useMemo(() => ({ theme, setTheme, toggleTheme, accent, setAccent, chatBackground, setChatBackground }), [theme, toggleTheme, accent, chatBackground])
  const antdConfig = useMemo(() => getAntdTheme(theme, accentOption.primary), [theme, accentOption.primary])

  return (
    <ThemeContext.Provider value={value}>
      <StyleProvider layer>
        <ConfigProvider theme={antdConfig}>{children}</ConfigProvider>
      </StyleProvider>
    </ThemeContext.Provider>
  )
}
