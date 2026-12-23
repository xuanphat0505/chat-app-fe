import { Search } from 'lucide-react'
import type { InputProps } from 'antd'
import { Input } from '@/components/atoms'

// Ô tìm kiếm nền đặc, có biểu tượng kính lúp ở cuối ô
export function SearchInput(props: Omit<InputProps, 'type' | 'variant' | 'suffix'>) {
  return <Input type="search" variant="filled" suffix={<Search className="size-4 text-emphasis" aria-hidden />} {...props} />
}
