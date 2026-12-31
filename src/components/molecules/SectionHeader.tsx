import { Plus } from 'lucide-react'
import { IconButton } from '@/components/atoms'

interface SectionHeaderProps {
  title: string
  addLabel?: string
  onAdd?: () => void
}

// Tiêu đề nhóm viết thường như câu, nhấn bằng độ đậm và màu chữ chính, có thể kèm nút "+" ở bên phải
export function SectionHeader({ title, addLabel = 'Thêm', onAdd }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-semibold text-emphasis">{title}</h3>
      {onAdd && <IconButton size="sm" variant="soft" label={addLabel} icon={<Plus className="size-4" />} onClick={onAdd} />}
    </div>
  )
}
