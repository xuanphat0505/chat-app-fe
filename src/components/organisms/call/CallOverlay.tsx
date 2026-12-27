import { lazy, Suspense } from 'react'
import { useCall } from '@/hooks/useCall'
import { useDoNotDisturb } from '@/hooks/useDoNotDisturb'
import { useRingtone } from '@/hooks/useRingtone'
import { IncomingCallCard } from './IncomingCallCard'

// Màn hình cuộc gọi nạp khi cần vì kéo theo thư viện LiveKit khá nặng, người chưa gọi lần nào không phải tải
const CallWindow = lazy(() => import('./CallWindow').then((module) => ({ default: module.CallWindow })))

// Lớp giao diện cuộc gọi phủ lên toàn ứng dụng: không có cuộc gọi thì không hiện gì, đang đổ chuông thì hiện thẻ trả lời và phát chuông (đang không làm phiền thì thẻ gọn và không có chuông), đang chờ người kia thì phát hồi âm, còn lại hiện màn hình cuộc gọi
export function CallOverlay() {
  const { session, acceptCall, rejectCall, endCall } = useCall()
  const isDoNotDisturb = useDoNotDisturb()
  const incomingMode = isDoNotDisturb ? null : 'incoming'
  useRingtone(session?.phase === 'ringing' ? incomingMode : session?.phase === 'calling' ? 'outgoing' : null)

  if (!session) return null
  if (session.phase === 'ringing') return <IncomingCallCard session={session} isQuiet={isDoNotDisturb} onAccept={acceptCall} onReject={rejectCall} />
  return (
    <Suspense fallback={null}>
      <CallWindow session={session} onEnd={endCall} />
    </Suspense>
  )
}
