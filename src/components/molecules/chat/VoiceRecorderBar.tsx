import { Mic, Pause, Play, SendHorizontal, Trash2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { IconButton } from '@/components/atoms'
import { formatDuration } from '@/utils/formatters'
import { WaveformBars } from './WaveformBars'

interface VoiceRecorderBarProps {
  seconds: number
  // Mức âm lượng gần nhất theo phần trăm, vẽ thành sóng chạy theo giọng nói
  levels: number[]
  isPaused: boolean
  // Link nghe thử phần đã ghi, chỉ có khi đang tạm dừng
  previewUrl: string | null
  onPause: () => void
  onResume: () => void
  onCancel: () => void
  onSend: () => void
}

// Thanh hiện khi ghi âm: đang ghi thì có nút tạm dừng và sóng chạy theo giọng nói; tạm dừng thì có nút nghe lại và nút ghi tiếp; luôn có nút hủy và gửi
export function VoiceRecorderBar({ seconds, levels, isPaused, previewUrl, onPause, onResume, onCancel, onSend }: VoiceRecorderBarProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const bars = levels.length > 0 ? levels : [8]
  const playedCount = isPaused && (isPlaying || progress > 0) ? Math.round(progress * bars.length) : bars.length

  // Bấm nghe lại hoặc dừng nghe phần đã ghi
  const handleTogglePreview = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) audio.play().catch(() => setIsPlaying(false))
    else audio.pause()
  }

  // Nghe xong thì đưa sóng về trạng thái đã ghi đầy đủ
  const handleEnded = () => {
    setIsPlaying(false)
    setProgress(0)
  }

  // Ghi tiếp thì bỏ trạng thái nghe thử cũ
  const handleResume = () => {
    setIsPlaying(false)
    setProgress(0)
    onResume()
  }

  // Cập nhật tiến trình nghe thử theo tổng thời gian đã ghi vì tệp webm đang ghi thường không có thời lượng
  const handleTimeUpdate = (currentTime: number) => setProgress(seconds > 0 ? Math.min(currentTime / seconds, 1) : 0)

  return (
    <div className="flex flex-1 items-center gap-3" role="status" aria-label={isPaused ? 'Đã tạm dừng ghi âm' : 'Đang ghi âm'}>
      <IconButton label="Hủy ghi âm" icon={<Trash2 className="size-5" />} onClick={onCancel} />
      {isPaused ? (
        <IconButton
          label={isPlaying ? 'Dừng nghe' : 'Nghe lại'}
          variant="soft"
          icon={isPlaying ? <Pause className="size-5" /> : <Play className="size-5" />}
          disabled={!previewUrl}
          onClick={handleTogglePreview}
        />
      ) : (
        <span className="size-2.5 shrink-0 animate-pulse rounded-full bg-danger" aria-hidden />
      )}
      <span className="w-10 shrink-0 text-sm font-medium tabular-nums text-emphasis">{formatDuration(seconds)}</span>
      <WaveformBars bars={bars} playedCount={playedCount} className="flex-1 justify-end overflow-hidden" />
      {isPaused && previewUrl && (
        <audio ref={audioRef} src={previewUrl} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onEnded={handleEnded} onTimeUpdate={(event) => handleTimeUpdate(event.currentTarget.currentTime)} />
      )}
      {isPaused ? (
        <IconButton label="Ghi tiếp" icon={<Mic className="size-5" />} onClick={handleResume} />
      ) : (
        <IconButton label="Tạm dừng" icon={<Pause className="size-5" />} onClick={onPause} />
      )}
      <IconButton type="button" size="lg" variant="primary" label="Gửi tin thoại" icon={<SendHorizontal className="size-5" />} onClick={onSend} />
    </div>
  )
}
