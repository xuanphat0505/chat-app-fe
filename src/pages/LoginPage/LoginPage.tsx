import { Link } from 'react-router-dom'
import { AuthCard, LoginForm } from '@/components/organisms'
import { ROUTES } from '@/constants/routes'

// Trang đăng nhập
export function LoginPage() {
  return (
    <AuthCard
      title="Chào mừng trở lại"
      description="Đăng nhập để tiếp tục trò chuyện."
      footer={<>Chưa có tài khoản? <Link to={ROUTES.register} className="font-medium text-primary underline">Đăng ký</Link></>}
    >
      <LoginForm />
    </AuthCard>
  )
}
