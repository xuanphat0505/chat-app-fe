import { Avatar as AntAvatar } from 'antd'
import { cn } from '@/utils/cn'
import { getInitials } from '@/utils/getInitials'

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg'

interface AvatarProps {
  name: string
  src?: string
  size?: AvatarSize
  className?: string
}

const SIZE_PX: Record<AvatarSize, number> = { xs: 28.8, sm: 38.4, md: 48, lg: 76 }

const FALLBACK_COLORS = ['bg-primary', 'bg-info', 'bg-danger', 'bg-success', 'bg-secondary']

// Chọn màu nền cố định theo tên để cùng một người luôn có cùng màu
function getFallbackColor(name: string): string {
  const sum = [...name].reduce((total, char) => total + char.charCodeAt(0), 0)
  return FALLBACK_COLORS[sum % FALLBACK_COLORS.length]
}

// Ảnh đại diện tròn bao quanh Avatar của antd, nếu không có ảnh thì hiện chữ cái đầu của tên
export function Avatar({ name, src, size = 'sm', className }: AvatarProps) {
  return (
    <AntAvatar src={src} alt={name} size={SIZE_PX[size]} className={cn('shrink-0 select-none font-semibold text-white', !src && getFallbackColor(name), className)}>
      {getInitials(name)}
    </AntAvatar>
  )
}
