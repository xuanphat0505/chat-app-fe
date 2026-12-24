import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useEffect, useState, type ReactNode } from 'react'
import { useAuth } from '@/hooks/useAuth'

// Cung cấp QueryClient cho toàn app và xóa sạch cache khi đăng xuất để dữ liệu không lộ sang tài khoản khác
export function QueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: 1 } } }))
  const isLoggedIn = Boolean(useAuth().user)

  useEffect(() => {
    if (!isLoggedIn) queryClient.clear()
  }, [isLoggedIn, queryClient])

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
