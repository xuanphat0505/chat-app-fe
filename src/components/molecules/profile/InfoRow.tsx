import type { ReactNode } from 'react'

interface InfoRowProps {
  icon: ReactNode
  text: string
}

// Một dòng thông tin có icon bên trái, dùng trong hồ sơ cá nhân
export function InfoRow({ icon, text }: InfoRowProps) {
  return (
    <div className="flex items-center gap-3 text-sm text-text">
      <span className="text-text" aria-hidden>
        {icon}
      </span>
      <span className="truncate">{text}</span>
    </div>
  )
}
