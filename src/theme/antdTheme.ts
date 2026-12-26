import { theme as antdTheme, type ThemeConfig } from 'antd'
import type { Theme } from '@/types/theme'

// Token dùng chung cho cả hai theme, khớp với design.md
const BASE_TOKEN: ThemeConfig['token'] = {
  colorPrimary: '#4eac6d',
  colorSuccess: '#06d6a0',
  colorWarning: '#ffd166',
  colorError: '#ef476f',
  colorInfo: '#50a5f1',
  borderRadius: 4,
  fontSize: 14,
  controlHeight: 40,
  controlHeightSM: 32,
  controlHeightLG: 44,
}

// Token riêng của từng theme: màu chữ, nền và viền
const MODE_TOKEN: Record<Theme, ThemeConfig['token']> = {
  light: {
    colorText: '#495057',
    colorBgBase: '#ffffff',
    colorBgLayout: '#f2f2f2',
    colorBorder: '#eaeaf1',
  },
  dark: {
    colorText: '#adb5bd',
    colorBgBase: '#333333',
    colorBgContainer: '#333333',
    colorBgElevated: '#262626',
    colorBgLayout: '#2e2e2e',
    colorBorder: '#444444',
  },
}

// Tạo cấu hình theme antd theo chế độ sáng hoặc tối
export function getAntdTheme(theme: Theme, primaryColor: string): ThemeConfig {
  return {
    algorithm: theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: { ...BASE_TOKEN, colorPrimary: primaryColor, ...MODE_TOKEN[theme] },
  }
}
