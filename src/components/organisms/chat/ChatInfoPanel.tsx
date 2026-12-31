import { Drawer, Image } from 'antd'
import type { ReactNode } from 'react'
import { Button } from '@/components/atoms'
import { AttachmentCard, AvatarWithStatus } from '@/components/molecules'
import { STATUS_TEXT } from '@/constants/status'
import type { ChatInfo } from '@/types/chatInfo'
import type { Message } from '@/types/message'
import type { User } from '@/types/user'
import { describeMessage } from '@/utils/formatters'
import { getErrorMessage } from '@/utils/getErrorMessage'

interface ChatInfoPanelProps {
  open: boolean
  peer: User
  info?: ChatInfo
  isLoading: boolean
  error: unknown
  pinned: Message[]
  isBlockedByMe: boolean
  isBlockToggling: boolean
  onToggleBlock: () => void
  onJumpToMessage: (messageId: string) => void
  onClose: () => void
}

// Một mục của bảng thông tin: tiêu đề kèm nội dung, hoặc câu báo trống khi không có gì
function InfoSection({ title, isEmpty, emptyText, children }: { title: string; isEmpty: boolean; emptyText: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold text-emphasis">{title}</h3>
      {isEmpty ? <p className="text-sm text-text">{emptyText}</p> : children}
    </section>
  )
}

// Bảng thông tin trượt từ bên phải: hồ sơ người đối diện, tin ghim, ảnh và tệp đã chia sẻ, nút chặn hoặc bỏ chặn
export function ChatInfoPanel({ open, peer, info, isLoading, error, pinned, isBlockedByMe, isBlockToggling, onToggleBlock, onJumpToMessage, onClose }: ChatInfoPanelProps) {
  // Chọn phần ảnh và tệp theo trạng thái tải
  const renderShared = () => {
    if (isLoading) return <p className="text-sm text-text">Đang tải</p>
    if (error) return <p className="text-sm text-danger">{getErrorMessage(error)}</p>
    return (
      <>
        <InfoSection title="Ảnh đã chia sẻ" isEmpty={!info?.images.length} emptyText="Chưa có ảnh nào.">
          <div className="grid grid-cols-3 gap-2">
            <Image.PreviewGroup>
              {info?.images.map((image) => (
                <Image key={image.key} src={image.url} alt={image.name} height={88} style={{ objectFit: 'cover', borderRadius: 4, width: '100%' }} />
              ))}
            </Image.PreviewGroup>
          </div>
        </InfoSection>
        <InfoSection title="Tệp đã chia sẻ" isEmpty={!info?.files.length} emptyText="Chưa có tệp nào.">
          <div className="flex flex-col gap-2">
            {info?.files.map((file) => (
              <AttachmentCard key={file.key} fileName={file.name} fileSize={`${file.sizeMB} MB`} url={file.url} onDownload={() => window.open(file.url, '_blank', 'noopener,noreferrer')} />
            ))}
          </div>
        </InfoSection>
      </>
    )
  }

  return (
    <Drawer open={open} onClose={onClose} title="Thông tin cuộc trò chuyện" size={360} destroyOnHidden>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <AvatarWithStatus name={peer.name} src={peer.avatarUrl} status={peer.status} size="lg" />
          <h2 className="text-lg font-semibold text-emphasis">{peer.name}</h2>
          <p className="text-xs text-text">{STATUS_TEXT[peer.status]}</p>
        </div>
        <InfoSection title="Tin đã ghim" isEmpty={pinned.length === 0} emptyText="Chưa có tin nào được ghim.">
          <ul className="flex flex-col gap-1">
            {pinned.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => onJumpToMessage(item.id)} className="w-full truncate rounded-sm px-2 py-1 text-left text-sm text-text hover:bg-primary-subtle">
                  {describeMessage(item)}
                </button>
              </li>
            ))}
          </ul>
        </InfoSection>
        {renderShared()}
        <Button variant="outline" danger fullWidth loading={isBlockToggling} onClick={onToggleBlock}>
          {isBlockedByMe ? 'Bỏ chặn người này' : 'Chặn người này'}
        </Button>
      </div>
    </Drawer>
  )
}
