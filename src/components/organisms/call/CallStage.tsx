import { MicOff } from 'lucide-react'
import type { ReactNode } from 'react'
import { Avatar } from '@/components/atoms'
import type { CallPeer } from '@/types/call'

interface CallStageProps {
  peer: CallPeer
  status: string
  // Người kia đang tắt micro thì hiện biểu tượng micro gạch chéo cạnh tên
  isPeerMuted?: boolean
  // Video của người kia, không có thì hiện ảnh đại diện ở giữa
  remoteVideo?: ReactNode
  // Video của chính mình, hiện nhỏ ở góc
  localVideo?: ReactNode
  // Hàng nút điều khiển ở dưới
  controls: ReactNode
}

// Biểu tượng nhỏ báo người kia đang tắt micro
function MuteBadge() {
  return (
    <span className="flex size-5 items-center justify-center rounded-full bg-white/20" title="Đã tắt micro">
      <MicOff className="size-3" />
    </span>
  )
}

// Bố cục màn hình cuộc gọi: vùng hình chiếm toàn bộ chiều cao, nút điều khiển nổi ở dưới; có video thì tên và trạng thái nổi ở góc, không có thì ảnh đại diện ở giữa
export function CallStage({ peer, status, isPeerMuted, remoteVideo, localVideo, controls }: CallStageProps) {
  return (
    <>
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
        {remoteVideo ?? (
          <div className="flex flex-col items-center gap-3">
            <Avatar name={peer.name} src={peer.avatarUrl} size="lg" />
            <h2 className="flex items-center gap-2 text-xl font-semibold">{peer.name}{isPeerMuted && <MuteBadge />}</h2>
            <p className="text-sm text-white/70">{status}</p>
          </div>
        )}
        {remoteVideo && (
          <div className="absolute left-4 top-4 rounded-lg bg-black/40 px-3 py-1.5">
            <p className="flex items-center gap-1.5 text-sm font-semibold">{peer.name}{isPeerMuted && <MuteBadge />}</p>
            <p className="text-xs text-white/70">{status}</p>
          </div>
        )}
        {localVideo && <div className="absolute bottom-28 right-4 h-32 w-24 overflow-hidden rounded-lg border border-white/20 bg-black sm:h-40 sm:w-32">{localVideo}</div>}
        <div className="absolute inset-x-0 bottom-0 flex justify-center gap-4 bg-linear-to-t from-black/60 to-transparent px-6 pb-6 pt-12">{controls}</div>
      </div>
    </>
  )
}
