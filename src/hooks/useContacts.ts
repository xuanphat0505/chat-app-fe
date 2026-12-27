import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { contactApi } from '@/apis/contactApi'
import { userApi } from '@/apis/userApi'
import { setBlockedByMe } from '@/queries/chatCache'
import { chatKeys } from '@/queries/queryKeys'
import { useBlockedUsersQuery } from '@/queries/useBlockedUsersQuery'
import type { ContactGroup } from '@/types/contact'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { mapContactGroups } from '@/utils/mappers'

const NO_GROUPS: ContactGroup[] = []
const NO_IDS: string[] = []

// Danh bạ cùng danh sách người đang bị chặn, cung cấp thao tác xóa và chặn liên hệ; danh sách chặn dùng chung cache với Cài đặt và khung chat
export function useContacts() {
  const queryClient = useQueryClient()
  const contacts = useQuery({ queryKey: chatKeys.contacts, queryFn: contactApi.getContacts, select: mapContactGroups })
  const blocked = useBlockedUsersQuery()

  // Xóa liên hệ rồi cập nhật danh bạ theo dữ liệu server trả về
  const remove = useMutation({
    mutationFn: contactApi.removeContact,
    onSuccess: (apiGroups) => queryClient.setQueryData(chatKeys.contacts, apiGroups),
  })

  // Tải lại danh bạ ngầm khi server báo có thay đổi, lỗi thì giữ nguyên danh sách cũ
  const reload = () => queryClient.invalidateQueries({ queryKey: chatKeys.contacts })

  // Chặn hoặc bỏ chặn liên hệ, trả về true nếu giờ đang chặn
  const toggleBlock = async (contactId: string) => {
    const isBlocked = await userApi.toggleBlock(contactId)
    setBlockedByMe(queryClient, contactId, isBlocked)
    return isBlocked
  }

  return {
    groups: contacts.data ?? NO_GROUPS,
    blockedIds: blocked.data ?? NO_IDS,
    error: !contacts.data && contacts.error ? getErrorMessage(contacts.error) : null,
    isLoading: contacts.isPending,
    removeContact: (contactId: string) => remove.mutateAsync(contactId).then(() => undefined),
    toggleBlock,
    reload,
  }
}
