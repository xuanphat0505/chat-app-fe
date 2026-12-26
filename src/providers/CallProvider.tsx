import { message } from 'antd'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { callApi } from '@/apis/callApi'
import { SOCKET_EMIT, SOCKET_EVENTS } from '@/constants/socketEvents'
import { useSocket } from '@/hooks/useSocket'
import { useSocketEvent } from '@/hooks/useSocketEvent'
import type { ApiIncomingCall, CallEndReason, CallFailReason, CallPeer, CallSession } from '@/types/call'
import { describeEndNotice, describeFailNotice } from '@/utils/describeCallNotice'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { CallContext } from './callContext'

// Giữ trạng thái cuộc gọi duy nhất của người dùng: gửi các lệnh gọi qua socket, nhận sự kiện từ server, và xin token vào phòng LiveKit khi hai bên đã sẵn sàng
export function CallProvider({ children }: { children: ReactNode }) {
  const socket = useSocket()
  const [session, setSession] = useState<CallSession | null>(null)
  const sessionRef = useRef(session)
  // Người nhận mà mình đã hủy khi server chưa kịp báo callStarted, để hủy bù ngay khi server tạo xong cuộc gọi
  const pendingCancelRef = useRef<string | null>(null)

  useEffect(() => {
    sessionRef.current = session
  })

  // Cập nhật một phần của cuộc gọi hiện tại, không làm gì khi không còn cuộc gọi
  const patchSession = useCallback((patch: Partial<CallSession>) => setSession((prev) => prev && { ...prev, ...patch }), [])

  // Bắt đầu gọi, mỗi lần chỉ được một cuộc gọi
  const startCall = useCallback(
    (peer: CallPeer, isVideo: boolean) => {
      if (!socket || sessionRef.current) return
      pendingCancelRef.current = null
      socket.emit(SOCKET_EMIT.callUser, { to: peer.id, isVideo })
      setSession({ phase: 'calling', peer, isVideo, isIncoming: false })
    },
    [socket],
  )

  // Người nhận đồng ý, chờ server báo answerCall rồi mới vào phòng
  const acceptCall = useCallback(() => {
    const current = sessionRef.current
    if (!socket || current?.phase !== 'ringing') return
    socket.emit(SOCKET_EMIT.answerCall, { to: current.peer.id })
  }, [socket])

  // Người nhận từ chối cuộc gọi đang đổ chuông
  const rejectCall = useCallback(() => {
    const current = sessionRef.current
    if (!socket || !current) return
    socket.emit(SOCKET_EMIT.rejectCall, { to: current.peer.id })
    setSession(null)
  }, [socket])

  // Kết thúc hoặc hủy cuộc gọi hiện tại ở phía mình
  const endCall = useCallback(() => {
    const current = sessionRef.current
    if (!socket || !current) return
    if (current.phase === 'calling' && !current.roomId) pendingCancelRef.current = current.peer.id
    socket.emit(SOCKET_EMIT.endCall, { to: current.peer.id })
    setSession(null)
  }, [socket])

  // Server xác nhận đã tạo cuộc gọi, người gọi nhận được tên phòng; nếu mình đã hủy từ trước đó thì hủy bù ngay
  useSocketEvent<{ roomId: string }>(SOCKET_EVENTS.callStarted, ({ roomId }) => {
    const cancelledPeerId = pendingCancelRef.current
    if (cancelledPeerId) {
      pendingCancelRef.current = null
      socket?.emit(SOCKET_EMIT.endCall, { to: cancelledPeerId })
      return
    }
    patchSession({ roomId })
  })

  // Có người gọi đến, hiện thông báo đổ chuông; hai người gọi nhau cùng lúc thì cuộc gọi đến thắng cuộc gọi đi chưa được server xác nhận
  useSocketEvent<ApiIncomingCall>(SOCKET_EVENTS.callUser, ({ from, roomId, isVideo }) => {
    const current = sessionRef.current
    const isUnconfirmedOutgoing = current?.phase === 'calling' && !current.roomId
    if (current && !isUnconfirmedOutgoing) return
    const peer = { id: from._id, name: from.username, avatarUrl: from.avatar }
    setSession({ phase: 'ringing', peer, isVideo, isIncoming: true, roomId })
  })

  // Người nhận đã trả lời, cả hai bên chuyển sang vào phòng
  useSocketEvent<{ roomId: string }>(SOCKET_EVENTS.answerCall, ({ roomId }) => patchSession({ phase: 'inCall', roomId }))

  // Cuộc gọi kết thúc vì bất kỳ lý do nào, bỏ qua sự kiện của cuộc gọi cũ không còn khớp phòng
  useSocketEvent<{ roomId: string; reason: CallEndReason }>(SOCKET_EVENTS.callEnded, ({ roomId, reason }) => {
    const current = sessionRef.current
    if (!current || (current.roomId && current.roomId !== roomId)) return
    const notice = describeEndNotice(reason, current.isIncoming)
    if (notice) message.info(notice)
    setSession(null)
  })

  // Không gọi được, đang ở trong cuộc gọi khác thì giữ nguyên cuộc gọi hiện có
  useSocketEvent<{ reason: CallFailReason }>(SOCKET_EVENTS.callFailed, ({ reason }) => {
    pendingCancelRef.current = null
    message.warning(describeFailNotice(reason))
    if (reason !== 'in_call') setSession(null)
  })

  // Mất kết nối socket thì server đã kết thúc cuộc gọi, nên giao diện cũng thoát khỏi cuộc gọi
  useEffect(() => {
    if (!socket) return
    const handleDisconnect = () => {
      if (!sessionRef.current) return
      message.warning('Mất kết nối, cuộc gọi đã kết thúc')
      setSession(null)
    }
    socket.on('disconnect', handleDisconnect)
    return () => {
      socket.off('disconnect', handleDisconnect)
    }
  }, [socket])

  // Khi vào phòng thì xin token, lỗi thì báo và kết thúc cuộc gọi
  const phase = session?.phase
  const roomId = session?.roomId
  useEffect(() => {
    if (phase !== 'inCall' || !roomId) return
    let isCancelled = false
    callApi
      .getToken(roomId)
      .then((connection) => !isCancelled && patchSession({ connection }))
      .catch((error) => {
        if (isCancelled) return
        message.error(getErrorMessage(error, 'Không vào được cuộc gọi'))
        endCall()
      })
    return () => {
      isCancelled = true
    }
  }, [phase, roomId, patchSession, endCall])

  const value = useMemo(() => ({ session, startCall, acceptCall, rejectCall, endCall }), [session, startCall, acceptCall, rejectCall, endCall])
  return <CallContext.Provider value={value}>{children}</CallContext.Provider>
}
