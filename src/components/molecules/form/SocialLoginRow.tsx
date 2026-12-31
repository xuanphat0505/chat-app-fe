import { Divider } from '@/components/atoms'

interface SocialProvider {
  id: string
  label: string
  mark: string
}

// Danh sách nhà cung cấp tạm thời, dùng chữ cái thay icon thương hiệu vì Lucide không có sẵn
const SOCIAL_PROVIDERS: SocialProvider[] = [
  { id: 'facebook', label: 'Facebook', mark: 'f' },
  { id: 'twitter', label: 'Twitter', mark: 'X' },
  { id: 'google', label: 'Google', mark: 'G' },
]

interface SocialLoginRowProps {
  label: string
}

// Hàng nút đăng nhập bằng mạng xã hội kèm dòng kẻ có chữ, hiện mới là giao diện chưa gắn chức năng
export function SocialLoginRow({ label }: SocialLoginRowProps) {
  return (
    <div>
      <Divider label={label} />
      <div className="grid grid-cols-3 gap-3">
        {SOCIAL_PROVIDERS.map(({ id, label: name, mark }) => (
          <button
            key={id}
            type="button"
            aria-label={`Đăng nhập bằng ${name}`}
            className="h-10 cursor-pointer rounded bg-input-bg text-base font-medium text-emphasis transition-colors hover:bg-line focus-visible:outline-2 focus-visible:outline-primary"
          >
            {mark}
          </button>
        ))}
      </div>
    </div>
  )
}
