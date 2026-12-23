import { Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'
import { AuthLayout } from '@/layouts'
import { ChatPage } from '@/pages/ChatPage'
import { ForgotPasswordPage } from '@/pages/ForgotPasswordPage'
import { LoginPage } from '@/pages/LoginPage'
import { PreviewPage } from '@/pages/PreviewPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { ProtectedRoute } from './ProtectedRoute'

// Khai báo toàn bộ route: nhóm trang xác thực dùng AuthLayout, trang chat cần đăng nhập
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route path={ROUTES.register} element={<RegisterPage />} />
        <Route path={ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.home} element={<ChatPage />} />
      </Route>
      <Route path={ROUTES.preview} element={<PreviewPage />} />
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  )
}
