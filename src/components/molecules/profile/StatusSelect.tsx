import { Dropdown } from 'antd'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { UserStatus } from '@/types/user'

interface StatusSelectProps {
  status: UserStatus
  onChange: (status: UserStatus) => void
}

const STATUS_LABEL: Record<UserStatus, string> = {
  online: 'Đang hoạt động',
  away: 'Bận',
  invisible: 'Ẩn',
  offline: 'Ngoại tuyến',
}

// Mô tả ngắn hiện dưới tên trạng thái trong menu chọn
const STATUS_HINT: Partial<Record<UserStatus, string>> = {
  away: 'Không đổ chuông, không hiện thông báo',
  invisible: 'Bạn bè thấy bạn ngoại tuyến',
}

const STATUS_COLOR: Record<UserStatus, string> = {
  online: 'bg-success',
  away: 'bg-warning',
  invisible: 'bg-offline',
  offline: 'bg-offline',
}

// Các trạng thái người dùng được tự chọn, trạng thái ngoại tuyến do server tự đặt
const SELECTABLE_STATUSES: UserStatus[] = ['online', 'away', 'invisible']

// Chấm màu nhỏ đi kèm tên trạng thái
function StatusMark({ status }: { status: UserStatus }) {
  return <span className={cn('size-2 rounded-full', STATUS_COLOR[status])} aria-hidden />
}

// Chấm màu và tên trạng thái cách nhau 10px
function StatusLabel({ status }: { status: UserStatus }) {
  return (
    <span className="flex items-center gap-2.5">
      <StatusMark status={status} />
      {STATUS_LABEL[status]}
    </span>
  )
}

// Dòng trạng thái hiện tại, bấm vào mở menu chọn trạng thái khác
export function StatusSelect({ status, onChange }: StatusSelectProps) {
  const items = SELECTABLE_STATUSES.map((value) => ({
    key: value,
    label: (
      <div>
        <StatusLabel status={value} />
        {STATUS_HINT[value] && <p className="pl-4.5 text-xs text-text">{STATUS_HINT[value]}</p>}
      </div>
    ),
    onClick: () => onChange(value),
  }))

  return (
    <Dropdown trigger={['click']} menu={{ items, selectedKeys: [status] }}>
      <button type="button" className="mt-2 flex cursor-pointer items-center gap-2.5 text-xs text-text">
        <StatusLabel status={status} />
        <ChevronDown className="size-3" aria-hidden />
      </button>
    </Dropdown>
  )
}
