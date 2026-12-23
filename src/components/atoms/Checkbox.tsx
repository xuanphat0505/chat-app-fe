import { Checkbox as AntCheckbox, type CheckboxProps as AntCheckboxProps } from 'antd'

interface CheckboxProps extends Omit<AntCheckboxProps, 'children'> {
  label: string
}

// Ô chọn kèm nhãn, bấm vào nhãn cũng chuyển trạng thái
export function Checkbox({ label, ...props }: CheckboxProps) {
  return <AntCheckbox {...props}>{label}</AntCheckbox>
}
