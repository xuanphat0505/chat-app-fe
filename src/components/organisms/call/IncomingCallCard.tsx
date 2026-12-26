import { Phone, PhoneOff, Video } from 'lucide-react'
import { Avatar } from '@/components/atoms'
import { CallControlButton } from '@/components/molecules'
import type { CallSession } from '@/types/call'

interface IncomingCallCardProps {
  session: CallSession
  onAccept: () => void
  onReject: () => void
}

// Thẻ báo có cuộc gọi đến ở góc màn hình, có nút trả lời và từ chối
export function IncomingCallCard({ session, onAccept, onReject }: IncomingCallCardProps) {
  const { peer, isVideo } = session

  return (
    <div role="alertdialog" aria-label={`Cuộc gọi đến từ ${peer.name}`} className="fixed right-4 top-4 z-1100 w-72 rounded-2xl border border-line bg-modal p-4 text-text shadow-card">
      <div className="flex items-center gap-3">
        <Avatar name={peer.name} src={peer.avatarUrl} size="md" />
        <div className="min-w-0">
          <p className="truncate font-semibold text-emphasis">{peer.name}</p>
          <p className="animate-pulse text-xs">{isVideo ? 'Cuộc gọi video đến...' : 'Cuộc gọi thoại đến...'}</p>
        </div>
      </div>
      <div className="mt-4 flex justify-center gap-8">
        <CallControlButton icon={<PhoneOff className="size-5" />} label="Từ chối" caption="Từ chối" variant="danger" onClick={onReject} />
        <CallControlButton icon={isVideo ? <Video className="size-5" /> : <Phone className="size-5" />} label="Trả lời" caption="Trả lời" variant="success" onClick={onAccept} />
      </div>
    </div>
  )
}
