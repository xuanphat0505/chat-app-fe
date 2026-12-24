import { Dropdown, Popover, type MenuProps } from 'antd'
import { Copy, EllipsisVertical, Pin, PinOff, Smile, Trash2, Undo2 } from 'lucide-react'
import { IconButton } from '@/components/atoms'
import { REACTION_ICONS } from '@/constants/chat'
import { cn } from '@/utils/cn'

interface MessageActionsProps {
  // Tin của mình mới được thu hồi, tin đã thu hồi chỉ còn ẩn ở phía mình
  isMine: boolean
  isRevoked: boolean
  canCopy: boolean
  isPinned: boolean
  myReaction?: string
  onReact: (icon: string) => void
  onCopy: () => void
  onTogglePin: () => void
  onRevoke: () => void
  onHide: () => void
}

// Hàng cảm xúc nhanh, cảm xúc mình đang chọn được tô nền
function ReactionPicker({ myReaction, onReact }: { myReaction?: string; onReact: (icon: string) => void }) {
  return (
    <div className="flex gap-1">
      {REACTION_ICONS.map((icon) => (
        <button
          key={icon}
          type="button"
          onClick={() => onReact(icon)}
          className={cn('size-8 rounded-full text-lg transition-transform hover:scale-125', myReaction === icon && 'bg-primary-subtle')}
        >
          {icon}
        </button>
      ))}
    </div>
  )
}

// Thanh thao tác hiện khi rê chuột vào tin (luôn hiện trên màn hình cảm ứng): thả cảm xúc và menu sao chép, ghim, thu hồi, xóa
export function MessageActions({ isMine, isRevoked, canCopy, isPinned, myReaction, onReact, onCopy, onTogglePin, onRevoke, onHide }: MessageActionsProps) {
  const items: MenuProps['items'] = [
    ...(canCopy ? [{ key: 'copy', label: 'Sao chép', icon: <Copy className="size-4" />, onClick: onCopy }] : []),
    ...(isRevoked
      ? []
      : [{ key: 'pin', label: isPinned ? 'Bỏ ghim' : 'Ghim', icon: isPinned ? <PinOff className="size-4" /> : <Pin className="size-4" />, onClick: onTogglePin }]),
    ...(isMine && !isRevoked ? [{ key: 'revoke', label: 'Thu hồi', icon: <Undo2 className="size-4" />, danger: true, onClick: onRevoke }] : []),
    { key: 'hide', label: 'Xóa ở phía tôi', icon: <Trash2 className="size-4" />, danger: true, onClick: onHide },
  ]

  return (
    <div className="flex items-center opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100">
      {!isRevoked && (
        <Popover trigger="click" content={<ReactionPicker myReaction={myReaction} onReact={onReact} />}>
          <IconButton size="sm" label="Thả cảm xúc" icon={<Smile className="size-4" />} />
        </Popover>
      )}
      <Dropdown trigger={['click']} placement="bottomRight" menu={{ items }}>
        <IconButton size="sm" label="Tùy chọn tin nhắn" icon={<EllipsisVertical className="size-4" />} />
      </Dropdown>
    </div>
  )
}
