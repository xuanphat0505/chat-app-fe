import { useBlockedUsersQuery } from '@/queries/useBlockedUsersQuery'
import { BlockedUserRow } from './BlockedUserRow'

// Nội dung mục người đã chặn: liệt kê từng người kèm nút bỏ chặn
export function BlockedUsersSection() {
  const { data: blockedIds = [] } = useBlockedUsersQuery()

  if (blockedIds.length === 0) return <p className="text-sm text-text">Bạn chưa chặn ai</p>

  return (
    <div className="flex flex-col gap-3">
      {blockedIds.map((id) => (
        <BlockedUserRow key={id} userId={id} />
      ))}
    </div>
  )
}
