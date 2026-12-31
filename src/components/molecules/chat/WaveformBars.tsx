import { cn } from '@/utils/cn'

interface WaveformBarsProps {
  // Chiều cao từng cột theo phần trăm, từ 0 đến 100
  bars: number[]
  // Số cột đã phát, các cột trước mốc này được tô màu nhấn
  playedCount?: number
  className?: string
}

// Hình sóng âm gồm các cột bo tròn có chiều cao khác nhau, cột đã phát tô màu nhấn còn lại màu mờ
export function WaveformBars({ bars, playedCount = 0, className }: WaveformBarsProps) {
  return (
    <div className={cn('flex h-8 items-center gap-0.5', className)} aria-hidden>
      {bars.map((height, index) => (
        <span
          key={index}
          style={{ height: `${height}%` }}
          className={cn('w-0.75 min-w-0.5 flex-1 rounded-full transition-colors', index < playedCount ? 'bg-primary' : 'bg-text/30')}
        />
      ))}
    </div>
  )
}
