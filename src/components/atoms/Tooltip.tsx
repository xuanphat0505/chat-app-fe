import { useId, type ReactNode } from 'react'
import { Tooltip as ReactTooltip, type PlacesType } from 'react-tooltip'

type TooltipSide = 'top' | 'right' | 'bottom'

interface TooltipProps {
  text: string
  side?: TooltipSide
  children: ReactNode
}

const SIDE_TO_PLACE: Record<TooltipSide, PlacesType> = { top: 'top', right: 'right', bottom: 'bottom' }

// Màu lấy từ token theme và đảo ngược so với trang để dễ nổi bật: nền đen chữ trắng ở light, nền trắng chữ xám đậm ở dark
const TOOLTIP_STYLE = { backgroundColor: 'var(--emphasis)', color: 'var(--bubble-in)', opacity: 1 }

// Hiện chú thích ngắn khi rê chuột hoặc focus vào phần tử con, dùng thư viện react-tooltip
export function Tooltip({ text, side = 'right', children }: TooltipProps) {
  const id = useId()

  return (
    <>
      <span data-tooltip-id={id} className="inline-flex">
        {children}
      </span>
      <ReactTooltip id={id} content={text} place={SIDE_TO_PLACE[side]} style={TOOLTIP_STYLE} className="z-50 !text-xs shadow-card" />
    </>
  )
}
