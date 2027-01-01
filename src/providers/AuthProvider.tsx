import { message } from 'antd'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { authApi } from '@/apis/authApi'
import { userApi } from '@/apis/userApi'
import { refreshAccessToken, setAccessToken, setUnauthorizedHandler } from '@/apis/client'
import { STORAGE_KEYS } from '@/constants/app'
import type { ApiUser, LoginResponse, LoginResult, RegisterPayload } from '@/types/auth'
import type { User, UserStatus } from '@/types/user'
import { getDeviceId } from '@/utils/deviceId'
import { mapMyUser, toApiStatus } from '@/utils/mappers'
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
      saveUser(mapMyUser(apiUser))
    },
    [saveUser],
  )

  // Khi mở lại trang, nếu từng đăng nhập thì xin access token mới bằng cookie rồi gọi /me lấy hồ sơ mới nhất, thất bại thì coi như hết phiên
  useEffect(() => {
    setUnauthorizedHandler(clearSession)
    if (!readStoredUser()) return
    refreshAccessToken()
      .then(() => userApi.getMe())
      .then((apiUser) => saveUser(mapMyUser(apiUser)))
      .catch(clearSession)
      .finally(() => setIsInitializing(false))
    return () => setUnauthorizedHandler(null)
  }, [clearSession, saveUser])

  // Đăng nhập bằng email và mật khẩu, nếu server yêu cầu OTP thì trả về để giao diện hiện bước nhập mã
  const login = useCallback(
    async (email: string, password: string): Promise<LoginResult> => {
      const response = await authApi.login({ email, password, deviceId: getDeviceId() })
      if (response.requires2FA) {
        if (!response.challengeToken) throw new Error('Phản hồi đăng nhập không hợp lệ')
        return { requires2FA: true, email: response.email ?? email, challengeToken: response.challengeToken }
      }
      saveSession(response)
      return { requires2FA: false }
    },
    [saveSession],
  )

  // Đăng nhập bằng ID token của Google, kết quả xử lý giống đăng nhập bằng mật khẩu
  const loginWithGoogle = useCallback(
    async (idToken: string): Promise<LoginResult> => {
      const response = await authApi.googleLogin({ idToken, deviceId: getDeviceId() })
      if (response.requires2FA) {
        if (!response.challengeToken || !response.email) throw new Error('Phản hồi đăng nhập không hợp lệ')
        return { requires2FA: true, email: response.email, challengeToken: response.challengeToken }
      }
      saveSession(response)
      return { requires2FA: false }
    },
    [saveSession],
  )

  // Hoàn tất đăng nhập bằng mã OTP
  const verifyOtp = useCallback(
    async (challengeToken: string, otp: string) => {
      saveSession(await authApi.checkOtp({ challengeToken, otp, deviceId: getDeviceId() }))
    },
    [saveSession],
  )

  // Đăng ký tài khoản, không tự đăng nhập vì server không trả token
  const register = useCallback(async (payload: RegisterPayload) => {
    await authApi.register(payload)
  }, [])

  // Đang tự đăng xuất, để bỏ qua thông báo phiên bị thu hồi do chính lần đăng xuất này gây ra
  const isLoggingOutRef = useRef(false)

  // Đăng xuất: báo server thu hồi phiên, lỗi mạng cũng không chặn việc xóa phiên ở client
  const logout = useCallback(async () => {
    isLoggingOutRef.current = true
    try {
      await authApi.logout()
    } finally {
      clearSession()
      isLoggingOutRef.current = false
    }
  }, [clearSession])

  // Phiên đã bị server thu hồi (đăng xuất từ thiết bị khác, đổi mật khẩu...): báo người dùng và xóa phiên ở client mà không gọi lại server
  const expireSession = useCallback(() => {
    if (isLoggingOutRef.current || !readStoredUser()) return
    message.warning('Phiên đăng nhập đã kết thúc, vui lòng đăng nhập lại')
    clearSession()
  }, [clearSession])

  // Đổi trạng thái: cập nhật giao diện ngay, gọi server sau và hoàn lại trạng thái cũ nếu thất bại
  const changeStatus = useCallback(
    async (status: UserStatus) => {
      const apiStatus = toApiStatus(status)
      if (!user || !apiStatus) return
      const previous = user
      saveUser({ ...user, status })
      try {
        await userApi.changeStatus(apiStatus)
      } catch (error) {
        saveUser(previous)
        throw error
      }
    },
    [user, saveUser],
  )

  // Ghi trạng thái do server xác nhận vào người dùng hiện tại và localStorage, không gọi server
  const syncStatus = useCallback((status: UserStatus) => {
    setUser((current) => {
      if (!current || current.status === status) return current
      const next = { ...current, status }
      localStorage.setItem(STORAGE_KEYS.authUser, JSON.stringify(next))
      return next
    })
  }, [])

  // Cập nhật người dùng đang đăng nhập từ hồ sơ mới của server, dùng sau khi chỉnh sửa hồ sơ
  const updateUser = useCallback((apiUser: ApiUser) => saveUser(mapMyUser(apiUser)), [saveUser])

  const value = useMemo(
    () => ({ user, isInitializing, login, loginWithGoogle, verifyOtp, register, logout, expireSession, updateUser, changeStatus, syncStatus }),
    [user, isInitializing, login, loginWithGoogle, verifyOtp, register, logout, expireSession, updateUser, changeStatus, syncStatus],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
