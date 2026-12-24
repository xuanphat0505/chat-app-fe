import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { API_BASE_URL, ENDPOINTS } from './endpoints'

type RetriableConfig = InternalAxiosRequestConfig & { retried?: boolean }

// Các endpoint xác thực không được tự làm mới token khi gặp 401
const NO_REFRESH_URLS: string[] = Object.values(ENDPOINTS.auth)

let accessToken: string | null = null
let unauthorizedHandler: (() => void) | null = null
let refreshPromise: Promise<string> | null = null

// Lưu access token trong bộ nhớ để gắn vào header các request sau
export function setAccessToken(token: string | null) {
  accessToken = token
}

// Đọc access token hiện tại, dùng khi kết nối socket
export function getAccessToken() {
  return accessToken
}

// Đăng ký hàm được gọi khi phiên hết hạn và không thể làm mới
export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler
}

// Instance axios dùng chung, gửi kèm cookie để server nhận refresh token
export const apiClient = axios.create({ baseURL: API_BASE_URL, withCredentials: true })

// Xin access token mới bằng refresh token trong cookie, gộp các lần gọi đồng thời thành một
export function refreshAccessToken(): Promise<string> {
  refreshPromise ??= axios
    .post<{ accessToken: string }>(ENDPOINTS.auth.refreshToken, undefined, { baseURL: API_BASE_URL, withCredentials: true })
    .then((res) => {
      setAccessToken(res.data.accessToken)
      return res.data.accessToken
    })
    .finally(() => {
      refreshPromise = null
    })
  return refreshPromise
}

// Gắn access token vào header Authorization nếu đang có
apiClient.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

// Khi gặp 401 ở endpoint thường thì làm mới token và gọi lại một lần, thất bại thì báo hết phiên
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as RetriableConfig | undefined
    const shouldRefresh =
      error.response?.status === 401 && config && !config.retried && !NO_REFRESH_URLS.includes(config.url ?? '')
    if (!shouldRefresh) return Promise.reject(error)

    config.retried = true
    try {
      const token = await refreshAccessToken()
      config.headers.Authorization = `Bearer ${token}`
      return apiClient(config)
    } catch {
      setAccessToken(null)
      unauthorizedHandler?.()
      return Promise.reject(error)
    }
  },
)
