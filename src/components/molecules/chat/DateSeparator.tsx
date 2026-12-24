interface DateSeparatorProps {
  label: string
}

// Dòng phân cách giữa các ngày trong khung chat
export function DateSeparator({ label }: DateSeparatorProps) {
  return (
    <div className="flex items-center gap-3 text-xs text-text">
      <span className="h-px flex-1 bg-line" />
      <span>{label}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}
