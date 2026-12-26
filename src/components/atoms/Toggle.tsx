import { Switch, type SwitchProps } from 'antd'

type ToggleProps = Pick<SwitchProps, 'checked' | 'disabled' | 'loading' | 'onChange'> & {
  // Nhãn đọc cho trình đọc màn hình vì công tắc không có chữ
  label: string
}

// Công tắc bật tắt của ứng dụng, bao quanh Switch của antd
export function Toggle({ label, ...props }: ToggleProps) {
  return <Switch aria-label={label} {...props} />
}
