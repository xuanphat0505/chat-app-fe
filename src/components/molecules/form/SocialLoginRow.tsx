import { Divider } from '@/components/atoms'

interface SocialProvider {
  id: string
  label: string
  mark: string
  colorClass: string
}

// Danh sách nhà cung cấp tạm thời, dùng chữ cái thay icon thương hiệu vì Lucide không có sẵn
const SOCIAL_PROVIDERS: SocialProvider[] = [
  { id: 'facebook', label: 'Facebook', mark: 'f', colorClass: 'text-[#4267b2]' },
  { id: 'twitter', label: 'Twitter', mark: 'X', colorClass: 'text-[#50a5f1]' },
  { id: 'google', label: 'Google', mark: 'G', colorClass: 'text-danger' },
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
        {SOCIAL_PROVIDERS.map(({ id, label: name, mark, colorClass }) => (
          <button
            key={id}
            type="button"
            aria-label={`Đăng nhập bằng ${name}`}
            className={`h-10 cursor-pointer rounded bg-input-bg text-base font-bold transition-opacity hover:opacity-80 ${colorClass}`}
          >
            {mark}
          </button>
        ))}
      </div>
    </div>
  )
}
