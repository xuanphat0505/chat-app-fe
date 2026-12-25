import { useEffect } from 'react'

export type RingtoneMode = 'incoming' | 'outgoing'

// Hai kiểu chuông tạo bằng âm thuần: chuông đến kêu hai tần số, hồi âm khi đang gọi kêu một tần số, mỗi kiểu có nhịp kêu và nghỉ riêng
const RINGTONES: Record<RingtoneMode, { frequencies: number[]; onMs: number; offMs: number }> = {
  incoming: { frequencies: [440, 480], onMs: 1000, offMs: 2000 },
  outgoing: { frequencies: [425], onMs: 1000, offMs: 3000 },
}

const RING_VOLUME = 0.12

// Phát chuông lặp lại bằng Web Audio khi mode có giá trị và dừng hẳn khi mode về null hoặc component tắt; trình duyệt chặn tự phát âm thanh thì chuông im lặng, không báo lỗi
export function useRingtone(mode: RingtoneMode | null) {
  useEffect(() => {
    if (!mode) return
    const { frequencies, onMs, offMs } = RINGTONES[mode]

    const context = new AudioContext()
    const gain = context.createGain()
    gain.gain.value = 0
    gain.connect(context.destination)
    const oscillators = frequencies.map((frequency) => {
      const oscillator = context.createOscillator()
      oscillator.frequency.value = frequency
      oscillator.connect(gain)
      oscillator.start()
      return oscillator
    })
    context.resume().catch(() => undefined)

    let timer = 0
    // Bật tiếng trong onMs rồi nghỉ offMs và lặp lại
    const ring = (isOn: boolean) => {
      gain.gain.value = isOn ? RING_VOLUME : 0
      timer = window.setTimeout(() => ring(!isOn), isOn ? onMs : offMs)
    }
    ring(true)

    return () => {
      window.clearTimeout(timer)
      oscillators.forEach((oscillator) => oscillator.stop())
      context.close().catch(() => undefined)
    }
  }, [mode])
}
