import { LiveKitRoom } from '@livekit/components-react'
import { message } from 'antd'
import { PhoneOff } from 'lucide-react'
import { CallControlButton } from '@/components/molecules'
import type { CallSession } from '@/types/call'
import { CallRoomView } from './CallRoomView'
import { CallStage } from './CallStage'

interface CallWindowProps {
  session: CallSession
  onEnd: () => void
}

// Màn hình cuộc gọi phủ toàn trang: chưa có token thì chỉ hiện trạng thái chờ và nút hủy, có token thì vào phòng LiveKit
export function CallWindow({ session, onEnd }: CallWindowProps) {
  const { peer, isVideo, phase, connection } = session

  // Không dùng được micro thì cuộc gọi vô nghĩa nên kết thúc luôn, không bật được camera thì chỉ báo lỗi và vẫn nói chuyện bình thường
  const handleMediaFailure = (_failure?: unknown, kind?: MediaDeviceKind) => {
    if (kind === 'audioinput') {
      message.error('Không dùng được micro, hãy kiểm tra quyền của trình duyệt. Cuộc gọi đã kết thúc')
      onEnd()
      return
    }
    message.error('Không bật được camera, hãy kiểm tra quyền của trình duyệt')
  }

  return (
    <div role="dialog" aria-label={`Cuộc gọi với ${peer.name}`} className="fixed inset-0 z-1100 flex flex-col bg-neutral-900 text-white">
      {connection ? (
        <LiveKitRoom serverUrl={connection.url} token={connection.token} audio video={isVideo} connect onDisconnected={onEnd} onMediaDeviceFailure={handleMediaFailure} className="flex min-h-0 flex-1 flex-col">
          <CallRoomView peer={peer} isVideo={isVideo} onEnd={onEnd} />
        </LiveKitRoom>
      ) : (
        <CallStage
          peer={peer}
          status={phase === 'calling' ? 'Đang gọi...' : 'Đang kết nối...'}
          controls={<CallControlButton icon={<PhoneOff className="size-5" />} label={phase === 'calling' ? 'Hủy cuộc gọi' : 'Kết thúc cuộc gọi'} variant="danger" onClick={onEnd} />}
        />
      )}
    </div>
  )
}
