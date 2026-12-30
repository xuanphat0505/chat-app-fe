// Các tùy chọn quyền riêng tư của người dùng
export interface PrivacySettings {
  // Cho người khác thấy mình đã đọc tin nhắn
  showReadReceipts: boolean
  // Cho người khác thấy mình đang online
  showOnlineStatus: boolean
  // Cho người khác thấy lần cuối mình online
  showLastSeen: boolean
}

// Danh sách khóa hợp lệ của PrivacySettings
export const PRIVACY_KEYS = ['showReadReceipts', 'showOnlineStatus', 'showLastSeen'] as const satisfies readonly (keyof PrivacySettings)[]
