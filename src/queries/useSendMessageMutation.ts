import { useMutation, useQueryClient } from '@tanstack/react-query'
import { messageApi } from '@/apis/messageApi'
import { useAuth } from '@/hooks/useAuth'
import type { Message, PendingAttachment } from '@/types/message'
import { mapMessage } from '@/utils/mappers'
import { patchMessage, replaceMessage, upsertMessage } from './chatCache'
import { chatKeys } from './queryKeys'

interface SendVariables {
  peerId: string
  tempId: string
  text: string
  files: File[]
  previewUrls: (string | undefined)[]
  durationSec?: number
  waveform?: number[]
}

// Phân loại một tệp theo mimetype giống server
function getFileKind(file: File): 'image' | 'audio' | 'file' {
  if (file.type.startsWith('image/')) return 'image'
  if (file.type.startsWith('audio/')) return 'audio'
  return 'file'
}

// Dựng tin tạm hiển thị ngay khi đang gửi, tệp dùng link xem trước tạm; giống server: toàn ảnh là tin ảnh, toàn âm thanh là tin thoại, ngược lại là tin tệp
function buildTempMessage({ tempId, text, files, previewUrls, durationSec, waveform }: SendVariables, senderId: string): Message {
  const kinds = files.map(getFileKind)
  const kind = files.length === 0 ? 'text' : kinds.every((item) => item === 'image') ? 'image' : kinds.every((item) => item === 'audio') ? 'audio' : 'file'
  return {
    id: tempId,
    senderId,
    kind,
    text: text || undefined,
    files: files.map((file, index) => ({
      url: previewUrls[index] ?? '',
      name: file.name,
      sizeMB: Number((file.size / (1024 * 1024)).toFixed(2)),
      kind: kinds[index],
      durationSec: kinds[index] === 'audio' && files.length === 1 ? durationSec : undefined,
      waveform: kinds[index] === 'audio' && files.length === 1 ? waveform : undefined,
    })),
    createdAt: new Date().toISOString(),
    isRead: false,
    isRevoked: false,
    isPinned: false,
    reactions: [],
    localStatus: 'sending',
    localFiles: files,
  }
}

// Gửi tin kiểu lạc quan: hiện tin tạm ngay (kèm tiến trình tải lên nếu có tệp), thay bằng tin thật khi thành công, đánh dấu lỗi để gửi lại
export function useSendMessageMutation(peerId: string) {
  const queryClient = useQueryClient()
  const myId = useAuth().user?.id

  const mutation = useMutation({
    mutationFn: ({ peerId: targetId, tempId, text, files, durationSec, waveform }: SendVariables) =>
      messageApi.send(targetId, { text, files, durationSec, waveform }, (percent) => patchMessage(queryClient, targetId, tempId, { uploadProgress: percent })),
    onMutate: (variables) => upsertMessage(queryClient, variables.peerId, buildTempMessage(variables, myId ?? '')),
    onSuccess: (sent, { peerId: targetId, tempId, previewUrls }) => {
      replaceMessage(queryClient, targetId, tempId, mapMessage(sent))
      previewUrls.forEach((url) => url && URL.revokeObjectURL(url))
      queryClient.invalidateQueries({ queryKey: chatKeys.conversations })
    },
    onError: (_error, { peerId: targetId, tempId }) => patchMessage(queryClient, targetId, tempId, { localStatus: 'failed', uploadProgress: undefined }),
  })

  // Gửi tin mới gồm văn bản và các tệp đã chọn, id tạm ngẫu nhiên
  const send = (text: string, attachments: PendingAttachment[] = []) =>
    mutation.mutate({
      peerId,
      tempId: `temp-${crypto.randomUUID()}`,
      text,
      files: attachments.map((item) => item.file),
      previewUrls: attachments.map((item) => item.previewUrl),
      durationSec: attachments.find((item) => item.durationSec !== undefined)?.durationSec,
      waveform: attachments.find((item) => item.waveform)?.waveform,
    })

  // Gửi lại tin lỗi, dùng lại id tạm, tệp gốc và link xem trước nên tin cũ được thay chứ không bị nhân đôi
  const retry = (message: Message) =>
    mutation.mutate({
      peerId,
      tempId: message.id,
      text: message.text ?? '',
      files: message.localFiles ?? [],
      previewUrls: message.files.map((file) => file.url || undefined),
      durationSec: message.files.find((file) => file.durationSec !== undefined)?.durationSec,
      waveform: message.files.find((file) => file.waveform)?.waveform,
    })

  return { send, retry }
}
