import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, QueryProvider } from '@/providers'
import { AppRoutes } from '@/routes'

function App() {
  return (
    <AuthProvider>
      <QueryProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </QueryProvider>
    </AuthProvider>
  )
}

export default App
