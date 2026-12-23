// Tên hiển thị tạm của ứng dụng, sẽ đổi khi chốt tên sản phẩm
export const APP_NAME = 'Chat'

// Khóa lưu trong localStorage
export const STORAGE_KEYS = {
  theme: 'chat.theme',
  authUser: 'chat.authUser',
  deviceId: 'chat.deviceId',
} as const

// Các giá trị theme được hỗ trợ
export const THEMES = ['light', 'dark'] as const
