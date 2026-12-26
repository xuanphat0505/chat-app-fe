import { useRoomContext } from '@livekit/components-react'
import { RoomEvent } from 'livekit-client'
import { useEffect, useState } from 'react'

const WATCHED_EVENTS = [
  RoomEvent.ParticipantConnected,
  RoomEvent.ParticipantDisconnected,
  RoomEvent.TrackPublished,
  RoomEvent.TrackUnpublished,
  RoomEvent.TrackMuted,
  RoomEvent.TrackUnmuted,
]

// Cho biết người kia đang tắt micro; false khi họ chưa vào phòng, phải dùng bên trong LiveKitRoom
export function usePeerMicMuted() {
  const room = useRoomContext()
  const [isMuted, setIsMuted] = useState(false)

  // Lắng nghe các sự kiện của phòng rồi tính lại trạng thái micro của người kia
  useEffect(() => {
    const update = () => {
      const [peer] = Array.from(room.remoteParticipants.values())
      setIsMuted(Boolean(peer) && !peer.isMicrophoneEnabled)
    }
    update()
    WATCHED_EVENTS.forEach((event) => room.on(event, update))
    return () => {
      WATCHED_EVENTS.forEach((event) => room.off(event, update))
    }
  }, [room])

  return isMuted
}
