import { useEffect, useState } from 'react'

// Trả về giá trị sau khi ngừng thay đổi đủ delayMs, dùng để không gọi API ở mỗi lần gõ
export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(timer)
  }, [value, delayMs])

  return debounced
}
