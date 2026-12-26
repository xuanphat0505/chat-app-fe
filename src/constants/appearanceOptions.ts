import pattern1 from '@/assets/pattern-1.png'
import pattern2 from '@/assets/pattern-2.png'
import pattern3 from '@/assets/pattern-3.png'
import pattern4 from '@/assets/pattern-4.png'
import pattern5 from '@/assets/pattern-5.png'
import pattern6 from '@/assets/pattern-6.png'
import pattern7 from '@/assets/pattern-7.png'
import pattern8 from '@/assets/pattern-8.png'
import pattern9 from '@/assets/pattern-9.png'
import type { CSSProperties } from 'react'
import type { AccentId, ChatBackgroundId } from '@/types/theme'

export interface AccentOption {
  id: AccentId
  label: string
  primary: string
  hover: string
  active: string
  // Nền nhạt của vùng được nhấn mạnh ở theme sáng và tối
  subtleLight: string
  subtleDark: string
}

// Bảng màu chủ đạo, màu xanh lá là màu gốc của ứng dụng
export const ACCENT_OPTIONS: AccentOption[] = [
  { id: 'green', label: 'Xanh lá', primary: '#4eac6d', hover: '#42925d', active: '#3e8a57', subtleLight: '#dceee2', subtleDark: '#1f452c' },
  { id: 'blue', label: 'Xanh dương', primary: '#50a5f1', hover: '#3b8fdc', active: '#3585cb', subtleLight: '#dcebfa', subtleDark: '#1f3a52' },
  { id: 'violet', label: 'Tím', primary: '#6657d2', hover: '#5547bd', active: '#4f42b2', subtleLight: '#e3e0f7', subtleDark: '#2f2a5c' },
  { id: 'pink', label: 'Hồng', primary: '#e83e8c', hover: '#d2317a', active: '#c62d72', subtleLight: '#fadcec', subtleDark: '#5a1f3d' },
  { id: 'red', label: 'Đỏ', primary: '#f4476b', hover: '#dc3659', active: '#cf3254', subtleLight: '#fcdde4', subtleDark: '#5a1f2b' },
  { id: 'gray', label: 'Xám', primary: '#797c8c', hover: '#686b7a', active: '#626574', subtleLight: '#e6e7eb', subtleDark: '#3a3b42' },
]

export interface ChatBackgroundOption {
  id: ChatBackgroundId
  label: string
  style: CSSProperties
}

const PATTERN_SIZE = '200px'

// Tạo hình nền lặp lại từ một ảnh họa tiết
function pattern(image: string): CSSProperties {
  return { backgroundImage: `url("${image}")`, backgroundSize: PATTERN_SIZE }
}

// Các hình nền khung chat, mỗi hình là một ảnh họa tiết lặp lại trong thư mục assets
export const CHAT_BACKGROUND_OPTIONS: ChatBackgroundOption[] = [
  { id: 'none', label: 'Không có', style: {} },
  { id: 'pattern1', label: 'Họa tiết 1', style: pattern(pattern1) },
  { id: 'pattern2', label: 'Họa tiết 2', style: pattern(pattern2) },
  { id: 'pattern3', label: 'Họa tiết 3', style: pattern(pattern3) },
  { id: 'pattern4', label: 'Họa tiết 4', style: pattern(pattern4) },
  { id: 'pattern5', label: 'Họa tiết 5', style: pattern(pattern5) },
  { id: 'pattern6', label: 'Họa tiết 6', style: pattern(pattern6) },
  { id: 'pattern7', label: 'Họa tiết 7', style: pattern(pattern7) },
  { id: 'pattern8', label: 'Họa tiết 8', style: pattern(pattern8) },
  { id: 'pattern9', label: 'Họa tiết 9', style: pattern(pattern9) },
]
