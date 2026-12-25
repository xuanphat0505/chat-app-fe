import { Spin } from 'antd'
import { CallItem } from '@/components/molecules'
import { useCall } from '@/hooks/useCall'
import { useCallHistoryQuery } from '@/queries'
import { formatConversationTime } from '@/utils/formatConversationTime'
import { formatDuration } from '@/utils/formatDuration'
import { getErrorMessage } from '@/utils/getErrorMessage'

// Panel lịch sử cuộc gọi ở cột giữa: mỗi dòng cho biết hướng gọi, giờ và thời lượng, bấm vào để gọi lại cùng loại cuộc gọi
export function CallsPanel() {
  const history = useCallHistoryQuery()
  const { startCall } = useCall()

  // Chọn nội dung theo trạng thái tải, lỗi và rỗng
  const renderBody = () => {
    if (history.isPending) return <Spin className="mt-6 block" />
    if (history.error) return <p className="px-6 text-sm text-danger">{getErrorMessage(history.error)}</p>
    if (!history.data || history.data.length === 0) return <p className="px-6 text-sm text-text">Chưa có cuộc gọi nào.</p>
    return history.data.map((record) => (
      <CallItem
        key={record.id}
        name={record.peer.name}
        avatarUrl={record.peer.avatarUrl}
        direction={record.direction}
        kind={record.isVideo ? 'video' : 'voice'}
        dateText={formatConversationTime(record.createdAt)}
        durationText={record.durationSec > 0 ? formatDuration(record.durationSec) : '—'}
        onClick={() => startCall(record.peer, record.isVideo)}
      />
    ))
  }

  return (
    <div className="flex h-full flex-col">
      <header className="px-6 pb-4 pt-6">
        <h2 className="text-xl font-semibold text-emphasis">Cuộc gọi</h2>
      </header>
      <div className="flex-1 overflow-y-auto">{renderBody()}</div>
    </div>
  )
}
