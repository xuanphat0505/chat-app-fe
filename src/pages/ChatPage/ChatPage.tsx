import { useState } from 'react'
import { ChatTopbar, ContactsPanel, ConversationList, EmptyChatState, MessageComposer, MessageList, NotificationsPanel, ProfilePanel, SettingsPanel, SideMenu } from '@/components/organisms'
import { PinnedBar } from '@/components/molecules'
import { useAuth } from '@/hooks/useAuth'
import { useNotifications } from '@/hooks/useNotifications'
import { useTheme } from '@/hooks/useTheme'
import { MainLayout } from '@/layouts'
import { MOCK_CONVERSATIONS } from '@/mocks/conversations'
import { MOCK_MESSAGES } from '@/mocks/messages'
import { MOCK_CURRENT_USER } from '@/mocks/users'
import type { Message } from '@/types/message'
import type { SideMenuTab } from '@/types/navigation'

// Lấy giờ hiện tại dạng HH:mm để gán cho tin nhắn vừa gửi
function getCurrentTime(): string {
  return new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
}

// Trang chat chính: ghép side menu, danh sách hội thoại và khung chat với dữ liệu giả
export function ChatPage() {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const { unreadCount } = useNotifications()
  const [activeTab, setActiveTab] = useState<SideMenuTab>('chats')
  const [activeId, setActiveId] = useState<string>()
  const [messagesByConversation, setMessagesByConversation] = useState(MOCK_MESSAGES)
  const [showPinnedBar, setShowPinnedBar] = useState(true)

  const activeConversation = MOCK_CONVERSATIONS.find((item) => item.id === activeId)

  // Thêm tin nhắn văn bản mới của người dùng vào cuộc trò chuyện đang mở
  const handleSend = (text: string) => {
    if (!activeId) return
    const message: Message = { id: crypto.randomUUID(), senderId: MOCK_CURRENT_USER.id, type: 'text', text, time: getCurrentTime() }
    setMessagesByConversation((current) => ({ ...current, [activeId]: [...(current[activeId] ?? []), message] }))
  }

  // Chọn nội dung cột giữa theo tab đang mở
  const renderPanel = () => {
    if (activeTab === 'chats') return <ConversationList conversations={MOCK_CONVERSATIONS} activeId={activeId} onSelect={setActiveId} />
    if (activeTab === 'profile') return <ProfilePanel />
    if (activeTab === 'contacts') return <ContactsPanel />
    if (activeTab === 'notifications') return <NotificationsPanel />
    if (activeTab === 'settings') return <SettingsPanel />
    return <p className="p-6 text-sm text-text">Mục này sẽ được xây dựng ở bước sau.</p>
  }

  // ProtectedRoute đã chặn người chưa đăng nhập, dòng này chỉ để thu hẹp kiểu dữ liệu
  if (!user) return null

  return (
    <MainLayout
      sidebar={<SideMenu activeTab={activeTab} onTabChange={setActiveTab} theme={theme} onToggleTheme={toggleTheme} user={user} onLogout={logout} notificationCount={unreadCount} />}
      panel={renderPanel()}
    >
      {activeConversation ? (
        <div className="flex h-full flex-col">
          <ChatTopbar peer={activeConversation.peer} />
          {showPinnedBar && <PinnedBar count={2} onClose={() => setShowPinnedBar(false)} />}
          <MessageList messages={messagesByConversation[activeConversation.id] ?? []} currentUser={MOCK_CURRENT_USER} peer={activeConversation.peer} />
          <MessageComposer onSend={handleSend} />
        </div>
      ) : (
        <EmptyChatState onStart={() => setActiveTab('chats')} />
      )}
    </MainLayout>
  )
}
