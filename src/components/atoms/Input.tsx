import { Input as AntInput, type InputProps as AntInputProps } from 'antd'

type InputVariant = 'outlined' | 'filled'

interface InputProps extends Omit<AntInputProps, 'variant' | 'status'> {
  invalid?: boolean
  variant?: InputVariant
}

// Ô nhập liệu một dòng: outlined có viền, filled nền đặc; viền đỏ khi invalid
export function Input({ invalid = false, variant = 'outlined', ...props }: InputProps) {
  return <AntInput variant={variant} status={invalid ? 'error' : undefined} {...props} />
}
