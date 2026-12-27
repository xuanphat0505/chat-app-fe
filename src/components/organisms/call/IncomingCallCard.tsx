import { Phone, PhoneOff, Video } from 'lucide-react'
import type { ReactNode } from 'react'
import { Avatar } from '@/components/atoms'
import type { CallSession } from '@/types/call'
import { cn } from '@/utils/cn'

interface IncomingCallCardProps {
  session: CallSession
  // Đang không làm phiền: thêm chữ "Im lặng" vì máy không đổ chuông
  isQuiet?: boolean
  onAccept: () => void
  onReject: () => void
}

// Nút tròn nhỏ của thẻ cuộc gọi đến
function IncomingButton({ label, variant, onClick, children }: { label: string; variant: 'danger' | 'success'; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} className={cn('flex size-9 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-200 hover:opacity-90', variant === 'danger' ? 'bg-danger' : 'bg-success')}>
      {children}
    </button>
  )
}

// Thẻ báo có cuộc gọi đến ở góc màn hình: một dòng gọn gồm người gọi cùng hai nút từ chối và trả lời
export function IncomingCallCard({ session, isQuiet = false, onAccept, onReject }: IncomingCallCardProps) {
  const { peer, isVideo } = session
  const PickUpIcon = isVideo ? Video : Phone
  const callLabel = isVideo ? 'Cuộc gọi video đến' : 'Cuộc gọi thoại đến'

  return (
    <div role="alertdialog" aria-label={`Cuộc gọi đến từ ${peer.name}`} className="fixed right-4 top-4 z-1100 flex w-72 items-center gap-3 rounded-full border border-line bg-modal py-2 pl-2 pr-3 text-text shadow-card">
      <Avatar name={peer.name} src={peer.avatarUrl} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-emphasis">{peer.name}</p>
        <p className="truncate text-xs">{isQuiet ? `${callLabel} · Im lặng` : callLabel}</p>
      </div>
      <IncomingButton label="Từ chối" variant="danger" onClick={onReject}>
        <PhoneOff className="size-4" />
      </IncomingButton>
      <IncomingButton label="Trả lời" variant="success" onClick={onAccept}>
        <PickUpIcon className="size-4" />
      </IncomingButton>
    </div>
  )
}
