import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authApi } from '@/apis/authApi'
import { userApi } from '@/apis/userApi'
import { refreshAccessToken, setAccessToken, setUnauthorizedHandler } from '@/apis/client'
import { STORAGE_KEYS } from '@/constants/app'
import type { LoginResponse, LoginResult, RegisterPayload } from '@/types/auth'
import type { User } from '@/types/user'
import { getDeviceId } from '@/utils/deviceId'
import { mapApiUser } from '@/utils/mapApiUser'
import { AuthContext } from './authContext'

// Đọc người dùng đã lưu từ localStorage, trả về null nếu chưa có hoặc dữ liệu hỏng
function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.authUser)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

// Quản lý phiên đăng nhập thật: access token giữ trong bộ nhớ, refresh token nằm trong cookie, thông tin người dùng lưu localStorage
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser)
  const [isInitializing, setIsInitializing] = useState(() => readStoredUser() !== null)

  // Xóa toàn bộ dữ liệu phiên ở client
  const clearSession = useCallback(() => {
    setAccessToken(null)
    localStorage.removeItem(STORAGE_KEYS.authUser)
    setUser(null)
  }, [])

  // Lưu người dùng vào state và localStorage
  const saveUser = useCallback((nextUser: User) => {
    localStorage.setItem(STORAGE_KEYS.authUser, JSON.stringify(nextUser))
    setUser(nextUser)
  }, [])

  // Lưu phiên từ phản hồi đăng nhập thành công
  const saveSession = useCallback(
    (response: LoginResponse) => {
      if (!response.data) throw new Error('Phản hồi đăng nhập không hợp lệ')
      const { accessToken, ...apiUser } = response.data
      setAccessToken(accessToken)
      saveUser(mapApiUser(apiUser))
    },
    [saveUser],
  )

  // Khi mở lại trang, nếu từng đăng nhập thì xin access token mới bằng cookie rồi gọi /me lấy hồ sơ mới nhất, thất bại thì coi như hết phiên
  useEffect(() => {
    setUnauthorizedHandler(clearSession)
    if (!readStoredUser()) return
    refreshAccessToken()
      .then(() => userApi.getMe())
      .then((apiUser) => saveUser(mapApiUser(apiUser)))
      .catch(clearSession)
      .finally(() => setIsInitializing(false))
    return () => setUnauthorizedHandler(null)
  }, [clearSession, saveUser])

  // Đăng nhập bằng email và mật khẩu, nếu server yêu cầu OTP thì trả về để giao diện hiện bước nhập mã
  const login = useCallback(
    async (email: string, password: string): Promise<LoginResult> => {
      const response = await authApi.login({ email, password, deviceId: getDeviceId() })
      if (response.requires2FA) return { requires2FA: true, email: response.email ?? email }
      saveSession(response)
      return { requires2FA: false }
    },
    [saveSession],
  )

  // Hoàn tất đăng nhập bằng mã OTP
  const verifyOtp = useCallback(
    async (email: string, otp: string) => {
      saveSession(await authApi.checkOtp({ email, otp, deviceId: getDeviceId() }))
    },
    [saveSession],
  )

  // Đăng ký tài khoản, không tự đăng nhập vì server không trả token
  const register = useCallback(async (payload: RegisterPayload) => {
    await authApi.register(payload)
  }, [])

  // Đăng xuất: báo server xóa cookie, lỗi mạng cũng không chặn việc xóa phiên ở client
  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } finally {
      clearSession()
    }
  }, [clearSession])

  const value = useMemo(
    () => ({ user, isInitializing, login, verifyOtp, register, logout }),
    [user, isInitializing, login, verifyOtp, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
