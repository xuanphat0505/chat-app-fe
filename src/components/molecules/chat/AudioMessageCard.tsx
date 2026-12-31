import { Download, Pause, Play } from 'lucide-react'
import { useRef, useState } from 'react'
import { formatDuration } from '@/utils/formatters'
import { FALLBACK_WAVEFORM } from '@/utils/waveform'
import { WaveformBars } from './WaveformBars'

interface AudioMessageCardProps {
  src: string
  // Thời lượng do người gửi đếm, dùng để hiển thị vì tệp webm ghi từ trình duyệt thường không có thời lượng
  durationSec?: number
  // Các cột sóng âm đã lưu cùng tin, tin cũ không có thì dùng sóng mặc định
  waveform?: number[]
}

// Chỉ cho một tin thoại phát tại một thời điểm, tin mới phát thì dừng tin đang phát
let activeAudio: HTMLAudioElement | null = null

// Thẻ phát tin thoại dạng sóng âm: nút phát hoặc dừng, các cột sóng tô dần theo tiến trình, kéo hoặc bấm vào sóng để tua; không phát được thì hiện liên kết tải xuống
export function AudioMessageCard({ src, durationSec, waveform }: AudioMessageCardProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [hasError, setHasError] = useState(false)
  const total = durationSec ?? 0
  const bars = waveform?.length ? waveform : FALLBACK_WAVEFORM
  const playedCount = total > 0 ? Math.round((Math.min(currentTime, total) / total) * bars.length) : 0

  // Bấm phát hoặc dừng, dừng tin khác đang phát trước khi phát tin này
  const handleToggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      return
    }
    if (activeAudio && activeAudio !== audio) activeAudio.pause()
    activeAudio = audio
    audio.play().catch(() => setHasError(true))
  }

  // Kết thúc thì đưa sóng về đầu để nghe lại được
  const handleEnded = () => {
    setIsPlaying(false)
    setCurrentTime(0)
    if (activeAudio === audioRef.current) activeAudio = null
  }

  // Tua đến vị trí người dùng kéo trên sóng âm
  const handleSeek = (value: number) => {
    if (audioRef.current) audioRef.current.currentTime = value
    setCurrentTime(value)
  }

  if (hasError) {
    return (
      <a href={src} target="_blank" rel="noopener noreferrer" className="flex min-w-56 items-center gap-2 text-sm text-text underline">
        <Download className="size-4" aria-hidden />
        Không phát được, tải tin thoại
      </a>
    )
  }

  return (
    <div className="flex w-64 max-w-full items-center gap-3">
      <audio
        ref={audioRef}
        src={src || undefined}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onError={() => src && setHasError(true)}
      />
      <button
        type="button"
        aria-label={isPlaying ? 'Dừng' : 'Phát tin thoại'}
        disabled={!src}
        onClick={handleToggle}
        className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary-hover disabled:cursor-default disabled:opacity-60"
      >
        {isPlaying ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
      </button>
      <div className="relative min-w-0 flex-1">
        <WaveformBars bars={bars} playedCount={playedCount} />
        <input
          type="range"
          aria-label="Vị trí phát"
          min={0}
          max={total || 1}
          step={0.1}
          value={Math.min(currentTime, total || 1)}
          disabled={!src || total === 0}
          onChange={(event) => handleSeek(Number(event.target.value))}
          className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-default"
        />
      </div>
      <span className="w-10 shrink-0 text-right text-xs tabular-nums text-text">{formatDuration(Math.round(isPlaying || currentTime > 0 ? currentTime : total))}</span>
    </div>
  )
}
