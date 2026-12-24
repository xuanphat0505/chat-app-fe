import { useMutation, useQueryClient } from '@tanstack/react-query'
import { message as toast } from 'antd'
import { messageApi } from '@/apis/messageApi'
import type { Message } from '@/types/message'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { mapReactions } from '@/utils/mapMessage'
import { patchMessageById, removeMessageById, REVOKED_PATCH } from './chatCache'
import { chatKeys } from './queryKeys'

// Các thao tác trên một tin: thả cảm xúc, ghim, thu hồi cho cả hai và ẩn ở phía mình, mỗi thao tác ghi kết quả server trả về vào cache
export function useMessageActions(currentUserId: string) {
  const queryClient = useQueryClient()
  const showError = (error: unknown) => toast.error(getErrorMessage(error))

  const react = useMutation({
    mutationFn: ({ messageId, icon }: { messageId: string; icon: string }) => messageApi.react(messageId, icon),
    onSuccess: (emoji, { messageId }) => patchMessageById(queryClient, messageId, { reactions: mapReactions(emoji) }),
    onError: showError,
  })

  const pin = useMutation({
    mutationFn: (messageId: string) => messageApi.togglePin(messageId),
    onSuccess: (isPinned, messageId) => patchMessageById(queryClient, messageId, { isPinned }),
    onError: showError,
  })

  const revoke = useMutation({
    mutationFn: (messageId: string) => messageApi.revokeForBoth(messageId),
    onSuccess: (_data, messageId) => patchMessageById(queryClient, messageId, REVOKED_PATCH),
    onError: showError,
  })

  const hide = useMutation({
    mutationFn: (messageId: string) => messageApi.hideForSelf(messageId),
    onSuccess: (_data, messageId) => {
      removeMessageById(queryClient, messageId)
      queryClient.invalidateQueries({ queryKey: chatKeys.conversations })
    },
    onError: showError,
  })

  return {
    // Chọn lại đúng cảm xúc mình đã thả thì gỡ đi, chọn cảm xúc khác thì đổi
    toggleReaction: (target: Message, icon: string) => {
      const mine = target.reactions.find((reaction) => reaction.userId === currentUserId)
      react.mutate({ messageId: target.id, icon: mine?.icon === icon ? '' : icon })
    },
    togglePin: (target: Message) => pin.mutate(target.id),
    revoke: (target: Message) => revoke.mutate(target.id),
    hide: (target: Message) => hide.mutate(target.id),
  }
}

export type MessageActionHandlers = ReturnType<typeof useMessageActions>
