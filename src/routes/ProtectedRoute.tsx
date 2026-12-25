import { Spin } from 'antd'
import { Navigate, Outlet } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { CallOverlay } from '@/components/organisms'
import { CallProvider, ChatSocketSync, ChatUiProvider, NotificationsProvider, SocketProvider } from '@/providers'

// Chỉ cho vào các route con khi đã đăng nhập, đang khôi phục phiên thì chờ, chưa đăng nhập thì về trang đăng nhập; các route con có socket và thông báo thời gian thực
export function ProtectedRoute() {
  const { user, isInitializing } = useAuth()
  if (isInitializing) return <Spin fullscreen />
  if (!user) return <Navigate to={ROUTES.login} replace />
  return (
    <SocketProvider>
      <NotificationsProvider>
        <ChatUiProvider>
          <CallProvider>
            <ChatSocketSync />
            <Outlet />
            <CallOverlay />
          </CallProvider>
        </ChatUiProvider>
      </NotificationsProvider>
    </SocketProvider>
  )
}
