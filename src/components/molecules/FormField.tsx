import type { ReactNode } from 'react'

interface FormFieldProps {
  label: string
  htmlFor: string
  error?: string
  action?: ReactNode
  children: ReactNode
}

// Một trường biểu mẫu gồm nhãn, phần nhập, thông báo lỗi và hành động phụ cạnh nhãn
export function FormField({ label, htmlFor, error, action, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm">
        <label htmlFor={htmlFor} className="font-medium text-emphasis">
          {label}
        </label>
        {action}
      </div>
      {children}
      {error && (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
