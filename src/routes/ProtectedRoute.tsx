import { Spin } from 'antd'
import { Navigate, Outlet } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'

// Chỉ cho vào các route con khi đã đăng nhập, đang khôi phục phiên thì chờ, chưa đăng nhập thì về trang đăng nhập
export function ProtectedRoute() {
  const { user, isInitializing } = useAuth()
  if (isInitializing) return <Spin fullscreen />
  return user ? <Outlet /> : <Navigate to={ROUTES.login} replace />
}
