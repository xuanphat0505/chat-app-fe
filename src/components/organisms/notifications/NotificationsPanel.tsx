import { message, Spin } from 'antd'
import { useState } from 'react'
import { Button } from '@/components/atoms'
import { NotificationItem } from '@/components/molecules'
import { useNotifications } from '@/hooks/useNotifications'
import type { AppNotification } from '@/types/notification'
import { formatRelativeTime } from '@/utils/formatRelativeTime'
import { getErrorMessage } from '@/utils/getErrorMessage'

// Panel thông báo ở cột giữa: lời mời kết bạn có nút trả lời, cuộc gọi nhỡ và thông báo hệ thống
export function NotificationsPanel() {
  const { items, error, isLoading, markAllRead, respondToRequest } = useNotifications()
  const [respondingId, setRespondingId] = useState<string | null>(null)
  const hasUnread = items.some((item) => !item.isRead)

  // Trả lời lời mời, khóa các nút của thông báo đó trong lúc chờ server
  const handleRespond = async (item: AppNotification, accept: boolean) => {
    setRespondingId(item.id)
    try {
      await respondToRequest(item.id, accept)
      message.success(accept ? `Bạn và ${item.senderName} đã trở thành bạn bè` : 'Đã từ chối lời mời')
    } catch (err) {
      message.error(getErrorMessage(err))
    } finally {
      setRespondingId(null)
    }
  }

  // Đánh dấu tất cả đã đọc và báo lỗi nếu thất bại
  const handleMarkAllRead = () => {
    markAllRead().catch((err) => message.error(getErrorMessage(err)))
  }

  // Dựng nội dung chữ của thông báo theo loại
  const renderMessage = (item: AppNotification) => {
    if (item.type === 'friend_request') {
      return (
        <>
          <strong className="text-emphasis">{item.senderName}</strong> đã gửi cho bạn lời mời kết bạn
        </>
      )
    }
    if (item.type === 'missed_call') {
      return (
        <>
          Cuộc gọi {item.isVideo ? 'video ' : ''}nhỡ từ <strong className="text-emphasis">{item.senderName}</strong>
        </>
      )
    }
    return (
      <>
        <strong className="text-emphasis">{item.title}</strong> {item.content}
      </>
    )
  }

  // Hai nút chấp nhận và từ chối chỉ có ở lời mời kết bạn
  const renderActions = (item: AppNotification) =>
    item.type === 'friend_request' && (
      <>
        <Button size="sm" loading={respondingId === item.id} onClick={() => handleRespond(item, true)}>
          Chấp nhận
        </Button>
        <Button size="sm" variant="outline" disabled={respondingId === item.id} onClick={() => handleRespond(item, false)}>
          Từ chối
        </Button>
      </>
    )

  // Chọn nội dung phần danh sách theo trạng thái tải
  const renderList = () => {
    if (isLoading) return <Spin className="mt-6 w-full" />
    if (error) return <p className="px-6 text-sm text-danger">{error}</p>
    if (items.length === 0) return <p className="px-6 text-sm text-text">Bạn chưa có thông báo nào.</p>
    return items.map((item) => (
      <NotificationItem
        key={item.id}
        name={item.senderName}
        avatarUrl={item.senderAvatarUrl}
        message={renderMessage(item)}
        timeText={formatRelativeTime(item.createdAt)}
        unread={!item.isRead}
        actions={renderActions(item)}
      />
    ))
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between px-6 pb-4 pt-6">
        <h2 className="text-xl font-semibold text-emphasis">Thông báo</h2>
        {hasUnread && (
          <Button variant="ghost" size="sm" onClick={handleMarkAllRead}>
            Đã đọc tất cả
          </Button>
        )}
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto">{renderList()}</div>
    </div>
  )
}
