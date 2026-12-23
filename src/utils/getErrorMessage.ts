import { isAxiosError } from 'axios'

// Lấy thông báo lỗi từ phản hồi của server, không có thì dùng câu mặc định
export function getErrorMessage(error: unknown, fallback = 'Đã có lỗi xảy ra, vui lòng thử lại'): string {
  if (isAxiosError<{ message?: string }>(error)) {
    if (!error.response) return 'Không kết nối được tới máy chủ'
    return error.response.data?.message ?? fallback
  }
  return fallback
}
