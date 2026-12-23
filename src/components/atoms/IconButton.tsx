import { Button as AntButton, type ButtonProps as AntButtonProps } from 'antd'
import type { ReactNode } from 'react'

type IconButtonVariant = 'primary' | 'soft' | 'ghost'
type IconButtonSize = 'sm' | 'md' | 'lg'

interface IconButtonProps extends Omit<AntButtonProps, 'type' | 'htmlType' | 'variant' | 'color' | 'size' | 'icon' | 'children'> {
  icon: ReactNode
  label: string
  variant?: IconButtonVariant
  size?: IconButtonSize
  type?: 'button' | 'submit' | 'reset'
}

const VARIANT_PROPS: Record<IconButtonVariant, Pick<AntButtonProps, 'color' | 'variant'>> = {
  primary: { color: 'primary', variant: 'solid' },
  soft: { color: 'primary', variant: 'filled' },
  ghost: { color: 'default', variant: 'text' },
}

const SIZE_MAP: Record<IconButtonSize, AntButtonProps['size']> = { sm: 'small', md: 'middle', lg: 'large' }

// Nút chỉ có icon, bắt buộc có label để hỗ trợ trình đọc màn hình
export function IconButton({ icon, label, variant = 'ghost', size = 'md', type = 'button', ...props }: IconButtonProps) {
  return <AntButton {...VARIANT_PROPS[variant]} size={SIZE_MAP[size]} htmlType={type} icon={icon} aria-label={label} {...props} />
}
