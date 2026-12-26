import { Avatar, Button } from '@/components/atoms'
import { usePeerQuery } from '@/queries/usePeerQuery'
import { useToggleBlockMutation } from '@/queries/useToggleBlockMutation'

// Một người đã chặn: ảnh, tên và nút bỏ chặn; hồ sơ chưa tải xong thì chỉ hiện nút để vẫn bỏ chặn được
export function BlockedUserRow({ userId }: { userId: string }) {
  const { data: peer } = usePeerQuery(userId)
  const unblock = useToggleBlockMutation(userId)

  return (
    <div className="flex items-center gap-3">
      <Avatar name={peer?.name ?? ''} src={peer?.avatarUrl} size="sm" />
      <p className="min-w-0 flex-1 truncate text-sm font-semibold text-emphasis">{peer?.name ?? 'Đang tải...'}</p>
      <Button size="sm" variant="outline" loading={unblock.isPending} onClick={() => unblock.mutate()}>
        Bỏ chặn
      </Button>
    </div>
  )
}
