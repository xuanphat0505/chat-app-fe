import { useEffect, useRef, useState } from 'react'

const GOOGLE_SCRIPT_SRC = 'https://accounts.google.com/gsi/client'
const MIN_BUTTON_WIDTH = 200
// Google chỉ cho phép nút rộng tối đa 400px
const MAX_BUTTON_WIDTH = 400

// Khai báo phần nhỏ của thư viện Google Identity Services mà app dùng
interface GoogleIdentity {
  accounts: {
    id: {
      initialize: (options: { client_id: string; callback: (response: { credential: string }) => void }) => void
      renderButton: (element: HTMLElement, options: Record<string, string | number>) => void
    }
  }
}

declare global {
  interface Window {
    google?: GoogleIdentity
  }
}

export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined

let scriptPromise: Promise<void> | null = null
let isInitialized = false
// Hàm đang nhận token của Google, đặt lại mỗi khi nút được gắn vào màn hình
let credentialHandler: ((idToken: string) => void) | null = null

// Nạp script của Google một lần duy nhất, lỗi mạng thì cho phép thử lại ở lần sau
function loadGoogleScript(): Promise<void> {
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = GOOGLE_SCRIPT_SRC
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => {
      scriptPromise = null
      script.remove()
      reject(new Error('Không tải được script Google'))
    }
    document.head.appendChild(script)
  })
  return scriptPromise
}

// Khởi tạo Google Identity Services một lần, vì gọi lại sẽ bị Google cảnh báo
function initializeGoogle(google: GoogleIdentity, clientId: string) {
  if (isInitialized) return
  google.accounts.id.initialize({ client_id: clientId, callback: (response) => credentialHandler?.(response.credential) })
  isInitialized = true
}

// Vẽ nút đăng nhập chính thức của Google vào một khung, trả về trạng thái tải; onCredential nhận ID token khi người dùng chọn tài khoản
export function useGoogleButton(onCredential: (idToken: string) => void) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    credentialHandler = onCredential
    return () => {
      if (credentialHandler === onCredential) credentialHandler = null
    }
  }, [onCredential])

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return
    let isCancelled = false
    loadGoogleScript()
      .then(() => {
        const container = containerRef.current
        if (isCancelled || !container || !window.google) return
        initializeGoogle(window.google, GOOGLE_CLIENT_ID)
        const width = Math.min(Math.max(container.clientWidth, MIN_BUTTON_WIDTH), MAX_BUTTON_WIDTH)
        window.google.accounts.id.renderButton(container, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'signin_with',
          shape: 'rectangular',
          logo_alignment: 'center',
          locale: 'vi',
          width,
        })
        setStatus('ready')
      })
      .catch(() => !isCancelled && setStatus('error'))
    return () => {
      isCancelled = true
    }
  }, [])

  return { containerRef, status, isConfigured: Boolean(GOOGLE_CLIENT_ID) }
}
