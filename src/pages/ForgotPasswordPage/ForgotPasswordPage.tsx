import { Link } from 'react-router-dom'
import { AuthCard, ForgotPasswordForm } from '@/components/organisms'
import { ROUTES } from '@/constants/routes'

// Trang quên mật khẩu
export function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Quên mật khẩu"
      description="Nhập email để nhận mã xác nhận đặt lại mật khẩu."
      footer={<>Nhớ mật khẩu rồi? <Link to={ROUTES.login} className="font-medium text-primary underline">Đăng nhập</Link></>}
    >
      <ForgotPasswordForm />
    </AuthCard>
  )
}
