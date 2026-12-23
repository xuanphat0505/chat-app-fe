import { Input, type InputProps } from 'antd'
import { Eye, EyeOff } from 'lucide-react'

interface PasswordInputProps extends Omit<InputProps, 'type' | 'status'> {
  invalid?: boolean
}

// Ô nhập mật khẩu của antd có nút ẩn hoặc hiện, dùng icon Lucide cho đồng bộ
export function PasswordInput({ invalid = false, ...props }: PasswordInputProps) {
  return (
    <Input.Password
      status={invalid ? 'error' : undefined}
      iconRender={(visible) => (visible ? <Eye className="size-4" /> : <EyeOff className="size-4" />)}
      {...props}
    />
  )
}
