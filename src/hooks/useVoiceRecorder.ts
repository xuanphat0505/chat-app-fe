import { useCallback, useEffect, useRef, useState } from 'react'
import { LIVE_WAVEFORM_BARS, MAX_VOICE_SECONDS, MIN_VOICE_SECONDS, WAVEFORM_BARS } from '@/constants/chat'
import type { PendingAttachment } from '@/types/message'
import { buildWaveform, levelToPercent } from '@/utils/waveform'

// Các định dạng ghi âm thử lần lượt, trình duyệt nào hỗ trợ định dạng nào thì dùng định dạng đó
const MIME_CANDIDATES = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/ogg', 'audio/mp4']
const EXTENSIONS: Record<string, string> = { 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'm4a' }

interface VoiceRecorderOptions {
  // Gọi khi ghi xong và bản ghi đủ dài, kết quả đã bọc sẵn thành tệp đính kèm
  onFinish: (attachment: PendingAttachment) => void
  // Gọi khi không ghi được hoặc bản ghi bị bỏ, kèm câu thông báo cho người dùng
  onError: (message: string) => void
}

// Chọn định dạng ghi âm đầu tiên mà trình duyệt hỗ trợ, không có thì trả undefined
function pickMimeType(): string | undefined {
  if (typeof MediaRecorder === 'undefined') return undefined
  return MIME_CANDIDATES.find((type) => MediaRecorder.isTypeSupported(type))
}

// Đo mức âm lượng hiện tại từ bộ phân tích, giá trị từ 0 đến 1
function readLevel(analyser: AnalyserNode, buffer: Uint8Array<ArrayBuffer>): number {
  analyser.getByteTimeDomainData(buffer)
  let sum = 0
  for (const value of buffer) sum += ((value - 128) / 128) ** 2
  return Math.sqrt(sum / buffer.length)
}

// Nối luồng micro vào bộ phân tích âm thanh để đo âm lượng, trình duyệt không hỗ trợ thì trả null và tin vẫn gửi được nhưng không có sóng
function createAnalyser(stream: MediaStream, contextRef: { current: AudioContext | null }): AnalyserNode | null {
  try {
    const context = new AudioContext()
    const analyser = context.createAnalyser()
    analyser.fftSize = 256
    context.createMediaStreamSource(stream).connect(analyser)
    contextRef.current = context
    return analyser
  } catch {
    return null
  }
}

// Ghi âm bằng micro của trình duyệt: bắt đầu, tạm dừng để nghe lại rồi ghi tiếp, dừng để lấy bản ghi, hủy; tự dừng ở mức thời lượng tối đa và tắt micro khi rời khỏi
export function useVoiceRecorder({ onFinish, onError }: VoiceRecorderOptions) {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [liveLevels, setLiveLevels] = useState<number[]>([])
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const mimeTypeRef = useRef('')
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const levelBufferRef = useRef<Uint8Array<ArrayBuffer> | null>(null)
  const levelsRef = useRef<number[]>([])
  // Thời gian đã ghi của các đoạn trước khi tạm dừng và mốc bắt đầu của đoạn đang chạy, null khi đang tạm dừng
  const elapsedMsRef = useRef(0)
  const segmentStartRef = useRef<number | null>(null)
  const previewUrlRef = useRef<string | null>(null)
  const timerRef = useRef<number | null>(null)
  const shouldSendRef = useRef(true)
  const isStartingRef = useRef(false)
  // Tăng mỗi khi hủy hoặc rời màn hình, để lệnh xin micro đang chờ biết mình đã bị bỏ và không bật ghi ngầm
  const startTokenRef = useRef(0)
  const callbacksRef = useRef({ onFinish, onError })
  const isSupported = typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia) && Boolean(pickMimeType())

  useEffect(() => {
    callbacksRef.current = { onFinish, onError }
  })

  // Tổng thời gian đã ghi tính bằng mili giây, không tính lúc tạm dừng
  const getElapsedMs = useCallback(() => elapsedMsRef.current + (segmentStartRef.current === null ? 0 : performance.now() - segmentStartRef.current), [])

  // Bỏ link nghe thử đang giữ
  const clearPreview = useCallback(() => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    previewUrlRef.current = null
    setPreviewUrl(null)
  }, [])

  // Tạo link nghe thử từ phần đã ghi đến lúc tạm dừng
  const refreshPreview = useCallback(() => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    previewUrlRef.current = URL.createObjectURL(new Blob(chunksRef.current, { type: mimeTypeRef.current.split(';')[0] }))
    setPreviewUrl(previewUrlRef.current)
  }, [])

  // Tắt micro và đồng hồ đếm giờ
  const releaseResources = useCallback(() => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current)
    timerRef.current = null
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    audioContextRef.current?.close().catch(() => undefined)
    audioContextRef.current = null
    analyserRef.current = null
  }, [])

  // Dừng ghi dù đang ghi hay đang tạm dừng, bản ghi sẽ được xử lý ở sự kiện dừng của recorder
  const stop = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') recorderRef.current.stop()
  }, [])

  // Hủy ghi: dừng recorder và bỏ toàn bộ dữ liệu đã ghi
  const cancel = useCallback(() => {
    startTokenRef.current += 1
    shouldSendRef.current = false
    stop()
  }, [stop])

  // Chạy đồng hồ mỗi 0,1 giây: cập nhật thời gian, đo âm lượng cho sóng và tự dừng khi đạt thời lượng tối đa
  const startTicker = useCallback(() => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current)
    timerRef.current = window.setInterval(() => {
      const elapsed = getElapsedMs() / 1000
      setSeconds(Math.floor(elapsed))
      if (analyserRef.current && levelBufferRef.current) {
        levelsRef.current.push(readLevel(analyserRef.current, levelBufferRef.current))
        setLiveLevels(levelsRef.current.slice(-LIVE_WAVEFORM_BARS).map(levelToPercent))
      }
      if (elapsed >= MAX_VOICE_SECONDS) stop()
    }, 100)
  }, [getElapsedMs, stop])

  // Tạm dừng ghi tại đây và tạo bản nghe thử cho phần đã ghi
  const pause = useCallback(() => {
    const recorder = recorderRef.current
    if (recorder?.state !== 'recording') return
    recorder.pause()
    elapsedMsRef.current = getElapsedMs()
    segmentStartRef.current = null
    if (timerRef.current !== null) window.clearInterval(timerRef.current)
    timerRef.current = null
    setSeconds(Math.floor(elapsedMsRef.current / 1000))
    setIsPaused(true)
    recorder.requestData()
  }, [getElapsedMs])

  // Ghi tiếp từ chỗ đã tạm dừng, bỏ bản nghe thử cũ
  const resume = useCallback(() => {
    const recorder = recorderRef.current
    if (recorder?.state !== 'paused') return
    clearPreview()
    recorder.resume()
    segmentStartRef.current = performance.now()
    setIsPaused(false)
    startTicker()
  }, [clearPreview, startTicker])

  // Ghép dữ liệu đã ghi thành tệp và trả cho người dùng, bản ghi quá ngắn thì báo lỗi và bỏ
  const finishRecording = useCallback((mimeType: string) => {
    const durationSec = Math.round(getElapsedMs() / 100) / 10
    const chunks = chunksRef.current
    chunksRef.current = []
    elapsedMsRef.current = 0
    segmentStartRef.current = null
    const waveform = buildWaveform(levelsRef.current, WAVEFORM_BARS)
    if (!shouldSendRef.current || chunks.length === 0) return
    if (durationSec < MIN_VOICE_SECONDS) {
      callbacksRef.current.onError('Bản ghi quá ngắn')
      return
    }
    // Bỏ phần codecs khỏi mimetype vì server so khớp chính xác
    const baseType = mimeType.split(';')[0]
    const file = new File(chunks, `voice-${Date.now()}.${EXTENSIONS[baseType] ?? 'webm'}`, { type: baseType })
    callbacksRef.current.onFinish({ file, previewUrl: URL.createObjectURL(file), durationSec, waveform: waveform.length > 0 ? waveform : undefined })
  }, [getElapsedMs])

  // Xin quyền micro rồi bắt đầu ghi, lỗi quyền hoặc thiếu micro được báo qua onError
  const start = useCallback(async () => {
    const mimeType = pickMimeType()
    if (isStartingRef.current || (recorderRef.current && recorderRef.current.state !== 'inactive')) return
    if (!mimeType || !navigator.mediaDevices?.getUserMedia) {
      callbacksRef.current.onError('Trình duyệt này chưa hỗ trợ ghi âm')
      return
    }
    isStartingRef.current = true
    const token = startTokenRef.current
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      // Đã hủy hoặc rời màn hình trong lúc chờ cấp quyền thì tắt micro vừa mở và dừng lại
      if (token !== startTokenRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }
      const recorder = new MediaRecorder(stream, { mimeType })
      streamRef.current = stream
      recorderRef.current = recorder
      mimeTypeRef.current = mimeType
      chunksRef.current = []
      levelsRef.current = []
      elapsedMsRef.current = 0
      analyserRef.current = createAnalyser(stream, audioContextRef)
      levelBufferRef.current = analyserRef.current ? new Uint8Array(analyserRef.current.fftSize) : null
      shouldSendRef.current = true
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data)
        if (recorder.state === 'paused') refreshPreview()
      }
      recorder.onstop = () => {
        releaseResources()
        clearPreview()
        setIsRecording(false)
        setIsPaused(false)
        setSeconds(0)
        setLiveLevels([])
        finishRecording(mimeType)
      }
      recorder.start()
      segmentStartRef.current = performance.now()
      setSeconds(0)
      setIsPaused(false)
      setIsRecording(true)
      startTicker()
    } catch {
      releaseResources()
      // Bị hủy trong lúc chờ thì không báo lỗi quyền
      if (token === startTokenRef.current) callbacksRef.current.onError('Không thể truy cập micro')
    } finally {
      isStartingRef.current = false
    }
  }, [clearPreview, finishRecording, refreshPreview, releaseResources, startTicker])

  // Rời khỏi màn hình thì hủy bản ghi đang chạy, tắt micro và bỏ link nghe thử
  useEffect(
    () => () => {
      startTokenRef.current += 1
      shouldSendRef.current = false
      if (recorderRef.current && recorderRef.current.state !== 'inactive') recorderRef.current.stop()
      releaseResources()
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    },
    [releaseResources],
  )

  return { isRecording, isPaused, seconds, liveLevels, previewUrl, isSupported, start, pause, resume, stop, cancel }
}
