import { Popover } from 'antd'
import { Smile } from 'lucide-react'
import { EmojiPicker as FrimousseEmojiPicker, type EmojiPickerListCategoryHeaderProps, type EmojiPickerListEmojiProps } from 'frimousse'
import { IconButton } from '@/components/atoms'
import { cn } from '@/utils/cn'

interface EmojiPickerProps {
  onPick: (emoji: string) => void
  disabled?: boolean
}

// Nút emoji trong lưới, emoji đang được rê chuột hoặc chọn bằng phím được tô nền
function EmojiButton({ emoji, ...props }: EmojiPickerListEmojiProps) {
  return (
    <button {...props} className={cn('flex h-9 flex-1 items-center justify-center rounded-sm text-xl', emoji.isActive && 'bg-primary-subtle')}>
      {emoji.emoji}
    </button>
  )
}

// Tiêu đề nhóm emoji, dính ở đầu vùng cuộn nên cần có nền để không lộ emoji phía dưới
function CategoryHeader({ category, ...props }: EmojiPickerListCategoryHeaderProps) {
  return (
    <div {...props} className="bg-body px-3 pb-1 pt-3 text-xs font-semibold text-text">
      {category.label}
    </div>
  )
}

const LIST_COMPONENTS = { Emoji: EmojiButton, CategoryHeader }

// Nút mở bảng emoji đầy đủ của frimousse, danh sách ảo hóa nên chỉ dựng các hàng đang nhìn thấy; chọn một emoji thì báo ra ngoài để chèn vào ô soạn tin
export function EmojiPicker({ onPick, disabled = false }: EmojiPickerProps) {
  const content = (
    <FrimousseEmojiPicker.Root locale="vi" columns={8} onEmojiSelect={({ emoji }) => onPick(emoji)} className="flex h-[360px] w-[330px] flex-col">
      <FrimousseEmojiPicker.Search
        autoFocus
        placeholder="Tìm emoji"
        className="mx-3 mt-3 rounded-sm border border-line bg-body px-3 py-1.5 text-sm text-emphasis outline-none focus:border-primary"
      />
      <FrimousseEmojiPicker.Viewport className="relative mt-2 flex-1 outline-none">
        <FrimousseEmojiPicker.Loading className="absolute inset-0 flex items-center justify-center text-sm text-text">Đang tải emoji...</FrimousseEmojiPicker.Loading>
        <FrimousseEmojiPicker.Empty className="absolute inset-0 flex items-center justify-center text-sm text-text">Không tìm thấy emoji.</FrimousseEmojiPicker.Empty>
        <FrimousseEmojiPicker.List className="select-none pb-2" components={LIST_COMPONENTS} />
      </FrimousseEmojiPicker.Viewport>
    </FrimousseEmojiPicker.Root>
  )

  return (
    <Popover trigger="click" placement="topLeft" content={content} styles={{ container: { padding: 0 } }}>
      <IconButton label="Chọn emoji" icon={<Smile className="size-5" />} disabled={disabled} />
    </Popover>
  )
}
