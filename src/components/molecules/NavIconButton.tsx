import type { ReactNode } from 'react'
import { Tooltip } from '@/components/atoms'
import { cn } from '@/utils/cn'

interface NavIconButtonProps {
  icon: ReactNode
  label: string
  active?: boolean
  badge?: number
  onClick?: () => void
}

// Nút icon của thanh điều hướng bên trái, tab đang chọn đổi màu và có thanh chỉ báo
export function NavIconButton({ icon, label, active = false, badge = 0, onClick }: NavIconButtonProps) {
  return (
    <Tooltip text={label} side="right">
      <button
        type="button"
        aria-label={label}
        aria-current={active ? 'page' : undefined}
        onClick={onClick}
        className={cn(
          'relative flex size-12 items-center justify-center rounded-md transition-colors duration-200',
          'focus-visible:outline-2 focus-visible:outline-primary',
          active ? 'text-primary' : 'text-sidebar-item hover:text-primary',
        )}
      >
        {icon}
        {badge > 0 && (
          <span className="absolute right-1 top-1 flex min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-semibold leading-4 text-white">
            {badge > 9 ? '9+' : badge}
          </span>
        )}
        {active && <span className="absolute -right-2 top-1/2 h-5 w-0.5 -translate-y-1/2 bg-primary" />}
      </button>
    </Tooltip>
  )
}
