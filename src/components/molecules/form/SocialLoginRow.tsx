import { Divider } from '@/components/atoms'
import { useGoogleButton } from '@/hooks/useGoogleButton'

interface SocialLoginRowProps {
  label: string
  // Nhận ID token của Google khi người dùng chọn tài khoản
  onGoogleToken: (idToken: string) => void
}

// Hàng đăng nhập bằng mạng xã hội kèm dòng kẻ có chữ, hiện nút Google mặc định; chưa cấu hình Client ID thì ẩn cả hàng
export function SocialLoginRow({ label, onGoogleToken }: SocialLoginRowProps) {
  const { containerRef, status, isConfigured } = useGoogleButton(onGoogleToken)
  if (!isConfigured) return null

  return (
    <div>
      <Divider label={label} />
      <div ref={containerRef} className="flex min-h-10 justify-center" />
      {status === 'error' && <p className="mt-2 text-center text-sm text-text">Không tải được đăng nhập Google, hãy kiểm tra kết nối mạng</p>}
    </div>
  )
}
