import { Dropdown, type MenuProps } from 'antd'
import { ArrowLeft, Ban, EllipsisVertical, Info, Phone, Search, ShieldCheck, Video } from 'lucide-react'
import { IconButton } from '@/components/atoms'
import { AvatarWithStatus } from '@/components/molecules'
import { STATUS_TEXT } from '@/constants/status'
import type { User } from '@/types/user'

interface ChatTopbarProps {
  peer: User
  onVoiceCall?: () => void
  onVideoCall?: () => void
  onSearch?: () => void
  onInfo?: () => void
  onToggleBlock?: () => void
  isBlockedByMe?: boolean
  // Nút quay lại danh sách, chỉ hiện trên màn hình nhỏ
  onBack?: () => void
}

const ICON_CLASS = 'size-5'

// Thanh trên cùng của khung chat: thông tin người đối thoại và các nút hành động
export function ChatTopbar({ peer, onVoiceCall, onVideoCall, onSearch, onInfo, onToggleBlock, isBlockedByMe = false, onBack }: ChatTopbarProps) {
  // Menu thả xuống chỉ chứa thao tác chưa có nút riêng trên thanh
  const menuItems: MenuProps['items'] = [
    {
      key: 'block',
      label: isBlockedByMe ? 'Bỏ chặn' : 'Chặn',
      icon: isBlockedByMe ? <ShieldCheck className="size-4" /> : <Ban className="size-4" />,
      onClick: onToggleBlock,
    },
  ]

  return (
    <header className="flex items-center gap-3 border-b border-line bg-body/80 px-6 py-4 backdrop-blur-sm">
      {onBack && <IconButton label="Quay lại" icon={<ArrowLeft className={ICON_CLASS} />} onClick={onBack} className="md:hidden" />}
      <AvatarWithStatus name={peer.name} src={peer.avatarUrl} status={peer.status} size="sm" />
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-lg font-semibold leading-tight text-emphasis">{peer.name}</h2>
        <p className="text-xs text-text">{STATUS_TEXT[peer.status]}</p>
      </div>
      <div className="flex items-center gap-1">
        <IconButton label="Tìm trong cuộc trò chuyện" icon={<Search className={ICON_CLASS} />} onClick={onSearch} />
        <IconButton label="Gọi thoại" icon={<Phone className={ICON_CLASS} />} onClick={onVoiceCall} />
        <IconButton label="Gọi video" icon={<Video className={ICON_CLASS} />} onClick={onVideoCall} />
        <IconButton label="Thông tin" icon={<Info className={ICON_CLASS} />} onClick={onInfo} />
        <Dropdown trigger={['click']} placement="bottomRight" menu={{ items: menuItems }}>
          <IconButton label="Thêm tùy chọn" icon={<EllipsisVertical className={ICON_CLASS} />} />
        </Dropdown>
      </div>
    </header>
  )
}
