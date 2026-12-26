import type { ReactNode } from 'react'

interface SettingRowProps {
  title: string
  description?: string
  // Điều khiển nằm bên phải, thường là công tắc hoặc nút
  control: ReactNode
}

// Một dòng cài đặt gồm tiêu đề, mô tả ngắn và điều khiển ở bên phải
export function SettingRow({ title, description, control }: SettingRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="text-sm font-medium text-emphasis">{title}</p>
        {description && <p className="text-xs text-text">{description}</p>}
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  )
}
