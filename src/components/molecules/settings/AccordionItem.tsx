import { ChevronDown } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface AccordionItemProps {
  icon: ReactNode
  title: string
  children: ReactNode
}

// Một mục thu gọn: dòng tiêu đề có biểu tượng và mũi tên, bấm để nội dung trượt xuống hoặc thu lại; nội dung luôn được giữ trong cây nên form không mất dữ liệu đã nhập, và bị vô hiệu hóa khi đang đóng
export function AccordionItem({ icon, title, children }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()

  return (
    <div className="border-b border-line">
      <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setIsOpen((value) => !value)} className="flex w-full items-center gap-3 px-5 py-4 text-left">
        <span className="text-text [&_svg]:size-4">{icon}</span>
        <span className="flex-1 text-sm font-medium text-emphasis">{title}</span>
        <ChevronDown className={cn('size-4 text-text transition-transform', isOpen && 'rotate-180')} aria-hidden />
      </button>
      <div id={panelId} inert={!isOpen} className={cn('grid transition-[grid-template-rows,opacity] duration-300 ease-out', isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
        <div className="overflow-hidden">
          <div className="px-5 pb-5">{children}</div>
        </div>
      </div>
    </div>
  )
}
