import { Plus } from 'lucide-react'
import { IconButton } from '@/components/atoms'

interface SectionHeaderProps {
  title: string
  addLabel?: string
  onAdd?: () => void
}

// Tiêu đề nhóm viết hoa nhỏ, có thể kèm nút "+" ở bên phải
export function SectionHeader({ title, addLabel = 'Thêm', onAdd }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-xs font-medium uppercase text-text">{title}</h3>
      {onAdd && <IconButton size="sm" variant="soft" label={addLabel} icon={<Plus className="size-4" />} onClick={onAdd} />}
    </div>
  )
}
