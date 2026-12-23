import { Camera } from 'lucide-react'
import { useEffect, useMemo, useRef, type ChangeEvent } from 'react'
import { Avatar, Button } from '@/components/atoms'

interface AvatarUploadProps {
  name: string
  currentUrl?: string
  file: File | null
  onSelect: (file: File) => void
}

// Ảnh đại diện kèm nút chọn ảnh mới, hiển thị ảnh vừa chọn để xem trước
export function AvatarUpload({ name, currentUrl, file, onSelect }: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : undefined), [file])

  // Giải phóng đường dẫn xem trước khi đổi ảnh hoặc đóng biểu mẫu
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  // Chuyển tệp được chọn lên component cha
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const picked = event.target.files?.[0]
    if (picked) onSelect(picked)
    event.target.value = ''
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Avatar name={name} src={previewUrl ?? currentUrl} size="lg" />
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleChange} />
      <Button variant="soft" size="sm" icon={<Camera className="size-4" />} onClick={() => inputRef.current?.click()}>
        Đổi ảnh đại diện
      </Button>
    </div>
  )
}
