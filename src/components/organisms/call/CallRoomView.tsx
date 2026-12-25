import { RoomAudioRenderer, useRemoteParticipants, useTracks, VideoTrack } from '@livekit/components-react'
import { Track } from 'livekit-client'
import { useCallTimer } from '@/hooks/useCallTimer'
import { usePeerMicMuted } from '@/hooks/usePeerMicMuted'
import type { CallPeer } from '@/types/call'
import { formatDuration } from '@/utils/formatDuration'
import { CallControls } from './CallControls'
import { CallStage } from './CallStage'

interface CallRoomViewProps {
  peer: CallPeer
  isVideo: boolean
  onEnd: () => void
}

// Nội dung bên trong phòng LiveKit: phát âm thanh người kia, hiện video hai phía khi camera đang bật, đồng hồ chạy khi người kia đã vào phòng
export function CallRoomView({ peer, isVideo, onEnd }: CallRoomViewProps) {
  const remoteParticipants = useRemoteParticipants()
  const hasPeerJoined = remoteParticipants.length > 0
  const seconds = useCallTimer(hasPeerJoined)
  const isPeerMuted = usePeerMicMuted()

  // Chỉ lấy video camera đang bật, camera tắt thì quay về hiện ảnh đại diện
  const cameraTracks = useTracks([Track.Source.Camera]).filter((track) => !track.publication.isMuted)
  const remoteTrack = cameraTracks.find((track) => !track.participant.isLocal)
  const localTrack = cameraTracks.find((track) => track.participant.isLocal)

  return (
    <>
      <RoomAudioRenderer />
      <CallStage
        peer={peer}
        isPeerMuted={isPeerMuted}
        status={hasPeerJoined ? formatDuration(seconds) : 'Đang kết nối...'}
        remoteVideo={remoteTrack && <VideoTrack trackRef={remoteTrack} className="size-full object-contain" />}
        localVideo={localTrack && <VideoTrack trackRef={localTrack} className="size-full -scale-x-100 object-cover" />}
        controls={<CallControls isVideo={isVideo} onEnd={onEnd} />}
      />
    </>
  )
}
