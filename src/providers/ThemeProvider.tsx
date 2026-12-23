import { StyleProvider } from '@ant-design/cssinjs'
import { ConfigProvider } from 'antd'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { STORAGE_KEYS } from '@/constants/app'
import { getAntdTheme } from '@/theme/antdTheme'
import type { Theme } from '@/types/theme'
import { ThemeContext } from './themeContext'

// Đọc theme đã lưu, nếu chưa có thì theo cài đặt màu của hệ điều hành
function getInitialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEYS.theme)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

// Giữ trạng thái theme dùng chung: gắn class "dark" lên html, lưu localStorage và đồng bộ theme cho antd
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem(STORAGE_KEYS.theme, theme)
  }, [theme])

  // Chuyển qua lại giữa light và dark
  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, toggleTheme])
  const antdConfig = useMemo(() => getAntdTheme(theme), [theme])

  return (
    <ThemeContext.Provider value={value}>
      <StyleProvider layer>
        <ConfigProvider theme={antdConfig}>{children}</ConfigProvider>
      </StyleProvider>
    </ThemeContext.Provider>
  )
}
