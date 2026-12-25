import { useEffect, useState } from 'react'

// Đếm số giây trôi qua khi isRunning bật, tạm dừng khi tắt
export function useCallTimer(isRunning: boolean) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (!isRunning) return
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [isRunning])

  return seconds
}
