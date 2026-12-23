import type { ReactNode } from 'react'
import { Logo } from '@/components/atoms'
import { APP_NAME } from '@/constants/app'

// Năm hiện tại cho dòng bản quyền, tính một lần khi nạp module
const CURRENT_YEAR = new Date().getFullYear()

interface AuthCardProps {
  title: string
  description: string
  footer?: ReactNode
  children: ReactNode
}

// Nội dung thẻ xác thực: phần chính căn giữa theo chiều dọc, bản quyền ghim ở đáy thẻ
export function AuthCard({ title, description, footer, children }: AuthCardProps) {
  return (
    <div className="flex flex-1 flex-col items-center">
      <div className="my-auto w-full max-w-[434px] py-8">
        <Logo showName className="mb-8 lg:hidden" />
        <h1 className="text-center text-[1.625rem] font-medium text-emphasis">{title}</h1>
        <p className="mt-1 mb-10 text-center text-sm text-secondary">{description}</p>
        {children}
        {footer && <p className="mt-8 text-center text-sm">{footer}</p>}
      </div>
      <p className="text-xs text-secondary">
        © {CURRENT_YEAR} {APP_NAME}
      </p>
    </div>
  )
}
