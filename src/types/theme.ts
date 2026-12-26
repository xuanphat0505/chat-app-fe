import type { ACCENT_IDS, CHAT_BACKGROUND_IDS, THEMES } from '@/constants/app'

// Theme giao diện: light hoặc dark
export type Theme = (typeof THEMES)[number]

// Màu chủ đạo người dùng chọn
export type AccentId = (typeof ACCENT_IDS)[number]

// Hình nền khung chat người dùng chọn
export type ChatBackgroundId = (typeof CHAT_BACKGROUND_IDS)[number]
