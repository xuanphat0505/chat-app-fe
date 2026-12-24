import type { MessageReaction } from '@/types/message'
import { cn } from '@/utils/cn'

interface MessageReactionsProps {
  reactions: MessageReaction[]
  currentUserId: string
  onToggle: (icon: string) => void
}

// Gom các cảm xúc theo biểu tượng kèm số người thả, bấm vào để thả hoặc gỡ cảm xúc đó
export function MessageReactions({ reactions, currentUserId, onToggle }: MessageReactionsProps) {
  const groups = reactions.reduce<Map<string, { count: number; mine: boolean }>>((map, reaction) => {
    const group = map.get(reaction.icon) ?? { count: 0, mine: false }
    map.set(reaction.icon, { count: group.count + 1, mine: group.mine || reaction.userId === currentUserId })
    return map
  }, new Map())

  return (
    <div className="flex flex-wrap gap-1">
      {[...groups].map(([icon, { count, mine }]) => (
        <button
          key={icon}
          type="button"
          onClick={() => onToggle(icon)}
          className={cn('flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs shadow-card', mine ? 'border-primary bg-primary-subtle text-emphasis' : 'border-line bg-body text-text')}
        >
          <span>{icon}</span>
          {count > 1 && <span>{count}</span>}
        </button>
      ))}
    </div>
  )
}
