import { Button as AntButton, type ButtonProps as AntButtonProps } from 'antd'

type ButtonVariant = 'primary' | 'soft' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<AntButtonProps, 'type' | 'htmlType' | 'variant' | 'color' | 'size' | 'block'> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  type?: 'button' | 'submit' | 'reset'
}

// Ánh xạ kiểu hiển thị của ứng dụng sang color và variant của antd
const VARIANT_PROPS: Record<ButtonVariant, Pick<AntButtonProps, 'color' | 'variant'>> = {
  primary: { color: 'primary', variant: 'solid' },
  soft: { color: 'primary', variant: 'filled' },
  outline: { color: 'default', variant: 'outlined' },
  ghost: { color: 'default', variant: 'text' },
}

const SIZE_MAP: Record<ButtonSize, AntButtonProps['size']> = { sm: 'small', md: 'middle', lg: 'large' }

// Nút bấm của ứng dụng, bao quanh Button của antd với 4 kiểu và 3 kích thước
export function Button({ variant = 'primary', size = 'md', fullWidth = false, type = 'button', ...props }: ButtonProps) {
  return <AntButton {...VARIANT_PROPS[variant]} size={SIZE_MAP[size]} block={fullWidth} htmlType={type} {...props} />
}
