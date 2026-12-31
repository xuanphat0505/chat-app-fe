import { useState } from 'react';
import {
  CallsPanel,
  ChatWindow,
  ContactsPanel,
  ConversationList,
  EmptyChatState,
  NotificationsPanel,
  ProfilePanel,
  SettingsPanel,
  SideMenu,
} from '@/components/organisms';
import { useAuth } from '@/hooks/useAuth';
import { useChatUi } from '@/hooks/useChatUi';
import { useNotifications } from '@/hooks/useNotifications';
import { useTheme } from '@/hooks/useTheme';
import { MainLayout } from '@/layouts';
import { useConversationsQuery, usePeerQuery } from '@/queries';
import type { SideMenuTab } from '@/types/navigation';
import { getErrorMessage } from '@/utils/getErrorMessage';

// Trang chat chính: ghép side menu, danh sách hội thoại thật và khung chat của hội thoại đang mở
export function ChatPage() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const { activePeerId, openConversation } = useChatUi();
  const [activeTab, setActiveTab] = useState<SideMenuTab>('chats');
  const conversations = useConversationsQuery();

  // Người đang chat lấy từ danh sách hội thoại, nếu chưa từng nhắn tin thì tải hồ sơ từ danh bạ
  const peerFromList = conversations.data?.find((item) => item.peer.id === activePeerId)?.peer;
  const peerFromProfile = usePeerQuery(activePeerId, !peerFromList);
  const activePeer = peerFromList ?? peerFromProfile.data;

  // Mở hội thoại với một liên hệ rồi chuyển về tab tin nhắn
  const handleOpenChat = (peerId: string) => {
    openConversation(peerId);
    setActiveTab('chats');
  };

  // Chọn nội dung cột giữa theo tab đang mở
  const renderPanel = () => {
    if (activeTab === 'chats') {
      return (
        <ConversationList
          conversations={conversations.data ?? []}
          isLoading={conversations.isPending}
          error={conversations.error ? getErrorMessage(conversations.error) : null}
          activeId={activePeerId}
          onSelect={openConversation}
        />
      );
    }
    if (activeTab === 'profile') return <ProfilePanel />;
    if (activeTab === 'contacts') return <ContactsPanel onOpenChat={handleOpenChat} />;
    if (activeTab === 'notifications') return <NotificationsPanel />;
    if (activeTab === 'calls') return <CallsPanel />;
    if (activeTab === 'settings') return <SettingsPanel />;
    return <p className="p-6 text-sm text-text">Mục này sẽ được xây dựng ở bước sau.</p>;
  };

  // Chọn nội dung khung chat: hội thoại đang mở, báo lỗi khi không tải được người đối diện, hoặc màn hình chào
  const renderChat = () => {
    if (activePeer && user) return <ChatWindow key={activePeer.id} peer={activePeer} currentUser={user} />;
    if (peerFromProfile.isError)
      return (
        <p className="flex h-full items-center justify-center px-6 text-sm text-danger">
          {getErrorMessage(peerFromProfile.error)}
        </p>
      );
    return <EmptyChatState onStart={() => setActiveTab('chats')} />;
  };

  // ProtectedRoute đã chặn người chưa đăng nhập, dòng này chỉ để thu hẹp kiểu dữ liệu
  if (!user) return null;

  return (
    <MainLayout
      sidebar={
        <SideMenu
          activeTab={activeTab}
          onTabChange={setActiveTab}
          theme={theme}
          onToggleTheme={toggleTheme}
          user={user}
          onLogout={logout}
          notificationCount={unreadCount}
        />
      }
      panel={renderPanel()}
      isChatOpen={activeTab === 'chats' && Boolean(activePeer)}
    >
      {renderChat()}
    </MainLayout>
  );
}
