import type { PrivacySettings } from '@/types/privacy'

// Tên hiển thị tạm của ứng dụng, sẽ đổi khi chốt tên sản phẩm
export const APP_NAME = 'Chat'

// Quyền riêng tư mặc định, khớp với mặc định của server (bật hết)
export const DEFAULT_PRIVACY: PrivacySettings = { showReadReceipts: true, showOnlineStatus: true, showLastSeen: true }

// Khóa lưu trong localStorage
export const STORAGE_KEYS = {
  theme: 'chat.theme',
  authUser: 'chat.authUser',
  deviceId: 'chat.deviceId',
  accent: 'chat.accent',
  chatBackground: 'chat.chatBackground',
  privacy: 'chat.privacy',
} as const

// Các giá trị theme được hỗ trợ
export const THEMES = ['light', 'dark'] as const

// Các màu chủ đạo có thể chọn, màu đầu tiên là mặc định
export const ACCENT_IDS = ['green', 'blue', 'violet', 'pink', 'red', 'gray'] as const

// Các hình nền khung chat có thể chọn, giá trị đầu tiên là không có hình
export const CHAT_BACKGROUND_IDS = ['none', 'pattern1', 'pattern2', 'pattern3', 'pattern4', 'pattern5', 'pattern6', 'pattern7', 'pattern8', 'pattern9'] as const
