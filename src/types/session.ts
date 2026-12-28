// Một thiết bị đang đăng nhập do server trả về, thời gian là chuỗi ISO
export interface LoginSession {
  id: string
  userAgent: string
  ipAddress: string
  createdAt: string
  lastUsedAt: string
  isCurrent: boolean
}
