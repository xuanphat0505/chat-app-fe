import { message, Spin } from 'antd'
import { useState, type ReactNode } from 'react'
import { contactApi } from '@/apis/contactApi'
import { Avatar, Button } from '@/components/atoms'
import { SearchInput } from '@/components/molecules'
import { MIN_SEARCH_LENGTH } from '@/constants/contact'
import { useUserSearch } from '@/hooks/useUserSearch'
import type { SearchedUser } from '@/types/contact'
import { getErrorMessage } from '@/utils/getErrorMessage'

// Một người trong kết quả tìm kiếm, nút hành động nằm bên phải
function SearchResultItem({ name, avatarUrl, action }: { name: string; avatarUrl?: string; action: ReactNode }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <Avatar name={name} src={avatarUrl} size="sm" />
      <span className="flex-1 truncate text-sm font-medium text-emphasis">{name}</span>
      {action}
    </div>
  )
}


// Tìm người theo tên và gửi lời mời kết bạn ngay từ danh sách kết quả
export function AddBySearch() {
  const [keyword, setKeyword] = useState('')
  const [sendingId, setSendingId] = useState<string | null>(null)
  const { results, error, isLoading, isReady, markPending } = useUserSearch(keyword)

  // Gửi lời mời tới người được chọn rồi đổi nút sang đang chờ
  const handleAdd = async (user: SearchedUser) => {
    setSendingId(user.id)
    try {
      await contactApi.addContactById(user.id)
      markPending(user.id)
      message.success(`Đã gửi lời mời tới ${user.name}`)
    } catch (err) {
      message.error(getErrorMessage(err))
    } finally {
      setSendingId(null)
    }
  }

  // Nút hành động theo quan hệ hiện tại với người đó
  const renderAction = (user: SearchedUser) => {
    if (user.isFriend) return <span className="text-xs text-text">Đã là bạn bè</span>
    if (user.isPending) return <span className="text-xs text-text">Đang chờ</span>
    return (
      <Button size="sm" variant="soft" loading={sendingId === user.id} onClick={() => handleAdd(user)}>
        Kết bạn
      </Button>
    )
  }

  // Chọn nội dung phần kết quả theo trạng thái tìm kiếm
  const renderResults = () => {
    if (!isReady) return <p className="text-sm text-text">Nhập ít nhất {MIN_SEARCH_LENGTH} ký tự để tìm.</p>
    if (isLoading) return <Spin className="w-full py-4" />
    if (error) return <p className="text-sm text-danger">{error}</p>
    if (results.length === 0) return <p className="text-sm text-text">Không tìm thấy người dùng nào.</p>
    return results.map((user) => <SearchResultItem key={user.id} name={user.name} avatarUrl={user.avatarUrl} action={renderAction(user)} />)
  }

  return (
    <div className="flex flex-col gap-3">
      <SearchInput placeholder="Tìm theo tên..." aria-label="Tìm người dùng theo tên" value={keyword} onChange={(event) => setKeyword(event.target.value)} />
      <div className="max-h-72 min-h-24 overflow-y-auto">{renderResults()}</div>
    </div>
  )
}
