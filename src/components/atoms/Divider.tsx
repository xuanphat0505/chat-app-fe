import { Divider as AntDivider } from 'antd'

interface DividerProps {
  label?: string
  className?: string
}

// Đường kẻ ngang, có thể kèm chữ ở giữa như "Sign in with"
export function Divider({ label, className }: DividerProps) {
  return (
    <AntDivider plain className={className}>
      {label}
    </AntDivider>
  )
}
