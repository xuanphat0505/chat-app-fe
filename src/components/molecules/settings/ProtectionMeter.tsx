interface ProtectionMeterProps {
  enabled: number
  total: number
}

// Thanh tóm tắt số lớp bảo vệ đang bật: mỗi lớp một đoạn, đoạn đang bật mang màu chủ đạo
export function ProtectionMeter({ enabled, total }: ProtectionMeterProps) {
  const label = `${enabled} trong ${total} lớp bảo vệ đang bật`

  return (
    <div className="flex flex-col gap-2">
      <div role="img" aria-label={label} className="flex gap-1">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className={index < enabled ? 'h-1 flex-1 rounded-full bg-primary' : 'h-1 flex-1 rounded-full bg-line'} />
        ))}
      </div>
      <p className="text-xs tabular-nums text-text">{label}</p>
    </div>
  )
}
