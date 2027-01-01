import type { PrivacySettings } from './privacy'

// Trạng thái hiện diện do server quy định
export type ApiStatus = 'available' | 'busy' | 'invisible' | 'offline'

// Người dùng do server trả về, chỉ khai báo các trường client đang dùng
export interface ApiUser {
  _id: string
  email: string
  username: string
  code?: string
  avatar?: string
  location?: string
  slogan?: string
  blockedUsers?: string[]
  status?: ApiStatus
  // Lựa chọn hiện diện của chính mình (kể cả Ẩn), chỉ có trong hồ sơ của chính mình
  presencePreference?: Exclude<ApiStatus, 'offline'>
  // Quyền riêng tư của chính mình, chỉ có trong hồ sơ của chính mình
  privacy?: PrivacySettings
  // Các tùy chọn bảo mật của chính mình, chỉ có trong hồ sơ của chính mình
  is2FAEnabled?: boolean
  isDeviceVerificationEnabled?: boolean
  isLoginAlertEnabled?: boolean
}

// Dữ liệu chỉnh sửa hồ sơ gửi lên server
export interface UpdateInfoPayload {
  username: string
  location: string
  slogan: string
}

export interface LoginPayload {
  email: string
  password: string
  otp?: string
  deviceId?: string
}

export interface GoogleLoginPayload {
  idToken: string
  deviceId?: string
}

export interface RegisterPayload {
  email: string
  username: string
  password: string
}

export interface CheckOtpPayload {
  // Token do bước đăng nhập đúng mật khẩu cấp, bắt buộc để nhập mã OTP
  challengeToken: string
  otp: string
  deviceId: string
}

export interface ResetPasswordPayload {
  email: string
  otp: string
  newPassword: string
  confirmPassword: string
}

export interface ChangePasswordPayload {
  oldPassword: string
  newPassword: string
}

// Phản hồi đăng nhập: có data khi thành công, hoặc requires2FA khi cần nhập mã OTP
export interface LoginResponse {
  success: boolean
  message: string
  requires2FA?: boolean
  email?: string
  challengeToken?: string
  data?: ApiUser & { accessToken: string }
}

// Kết quả đăng nhập mà giao diện cần biết
export type LoginResult = { requires2FA: true; email: string; challengeToken: string } | { requires2FA: false }
