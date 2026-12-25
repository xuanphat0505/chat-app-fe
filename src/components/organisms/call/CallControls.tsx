import { Track } from 'livekit-client'
import { useTrackToggle } from '@livekit/components-react'
import { Mic, MicOff, PhoneOff, Video, VideoOff } from 'lucide-react'
import { CallControlButton } from '@/components/molecules'

interface CallControlsProps {
  isVideo: boolean
  onEnd: () => void
}

const ICON_CLASS = 'size-5'

// Các nút điều khiển trong phòng: bật tắt micro, bật tắt camera khi là cuộc gọi video, và kết thúc; phải đặt bên trong LiveKitRoom
export function CallControls({ isVideo, onEnd }: CallControlsProps) {
  const microphone = useTrackToggle({ source: Track.Source.Microphone })
  const camera = useTrackToggle({ source: Track.Source.Camera })

  return (
    <>
      <CallControlButton
        icon={microphone.enabled ? <Mic className={ICON_CLASS} /> : <MicOff className={ICON_CLASS} />}
        label={microphone.enabled ? 'Tắt micro' : 'Bật micro'}
        variant={microphone.enabled ? 'default' : 'off'}
        disabled={microphone.pending}
        onClick={() => microphone.toggle()}
      />
      {isVideo && (
        <CallControlButton
          icon={camera.enabled ? <Video className={ICON_CLASS} /> : <VideoOff className={ICON_CLASS} />}
          label={camera.enabled ? 'Tắt camera' : 'Bật camera'}
          variant={camera.enabled ? 'default' : 'off'}
          disabled={camera.pending}
          onClick={() => camera.toggle()}
        />
      )}
      <CallControlButton icon={<PhoneOff className={ICON_CLASS} />} label="Kết thúc cuộc gọi" variant="danger" onClick={onEnd} />
    </>
  )
}
