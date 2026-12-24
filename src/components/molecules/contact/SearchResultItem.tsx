import type { ReactNode } from 'react'
import { Avatar } from '@/components/atoms'

interface SearchResultItemProps {
  name: string
  avatarUrl?: string
  action: ReactNode
}

// Một người trong kết quả tìm kiếm, nút hành động nằm bên phải
export function SearchResultItem({ name, avatarUrl, action }: SearchResultItemProps) {
  return (
    <div className="flex items-center gap-3 py-2">
      <Avatar name={name} src={avatarUrl} size="sm" />
      <span className="flex-1 truncate text-sm font-medium text-emphasis">{name}</span>
      {action}
    </div>
  )
}
