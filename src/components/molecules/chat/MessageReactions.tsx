import type { MessageReaction } from '@/types/message'
import { cn } from '@/utils/cn'

interface MessageReactionsProps {
  reactions: MessageReaction[]
  currentUserId: string
  peerName: string
  onToggle: (icon: string) => void
}

// Gom các cảm xúc theo biểu tượng, kèm số người thả và tên những người đó để hiện khi rê chuột
function groupReactions(reactions: MessageReaction[], currentUserId: string, peerName: string) {
  const groups = new Map<string, { count: number; mine: boolean; names: string[] }>()
  reactions.forEach((reaction) => {
    const isMine = reaction.userId === currentUserId
    const group = groups.get(reaction.icon) ?? { count: 0, mine: false, names: [] }
    groups.set(reaction.icon, { count: group.count + 1, mine: group.mine || isMine, names: [...group.names, isMine ? 'Bạn' : peerName] })
  })
  return [...groups]
}

// Viên thuốc nhỏ bám vào góc dưới bong bóng, mỗi biểu tượng là một nút bấm để thả hoặc gỡ, cảm xúc của mình được tô nền
export function MessageReactions({ reactions, currentUserId, peerName, onToggle }: MessageReactionsProps) {
  return (
    <div className="flex items-center gap-0.5 rounded-full border border-line bg-body px-1 py-0.5 shadow-card">
      {groupReactions(reactions, currentUserId, peerName).map(([icon, { count, mine, names }]) => (
        <button
          key={icon}
          type="button"
          title={names.join(', ')}
          onClick={() => onToggle(icon)}
          className={cn('flex items-center gap-0.5 rounded-full px-1 text-xs leading-5', mine ? 'bg-primary-subtle text-emphasis' : 'text-text')}
        >
          <span className="text-sm">{icon}</span>
          {count > 1 && <span>{count}</span>}
        </button>
      ))}
    </div>
  )
}
