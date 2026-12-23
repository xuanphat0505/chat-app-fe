import { ChatPage } from '@/pages/ChatPage'
import { PreviewPage } from '@/pages/PreviewPage'

// Gốc ứng dụng: mặc định là trang chat, thêm #preview vào địa chỉ để xem bộ component
function App() {
  return window.location.hash === '#preview' ? <PreviewPage /> : <ChatPage />
}

export default App
