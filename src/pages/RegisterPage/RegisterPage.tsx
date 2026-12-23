import { Link } from 'react-router-dom'
import { AuthCard, RegisterForm } from '@/components/organisms'
import { ROUTES } from '@/constants/routes'

// Trang đăng ký
export function RegisterPage() {
  return (
    <AuthCard
      title="Tạo tài khoản"
      description="Đăng ký để bắt đầu trò chuyện."
      footer={<>Đã có tài khoản? <Link to={ROUTES.login} className="font-medium text-primary underline">Đăng nhập</Link></>}
    >
      <RegisterForm />
    </AuthCard>
  )
}
