import { useCallback, useEffect, useState } from 'react'
import { contactApi } from '@/apis/contactApi'
import { userApi } from '@/apis/userApi'
import type { ContactGroup } from '@/types/contact'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { mapContactGroups } from '@/utils/mapContactGroups'

// Tải danh bạ cùng danh sách người đang bị chặn, cung cấp thao tác xóa và chặn liên hệ
export function useContacts() {
  const [groups, setGroups] = useState<ContactGroup[]>([])
  const [blockedIds, setBlockedIds] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isActive = true
    Promise.all([contactApi.getContacts(), userApi.getMe()])
      .then(([apiGroups, me]) => {
        if (!isActive) return
        setGroups(mapContactGroups(apiGroups))
        setBlockedIds(me.blockedUsers ?? [])
      })
      .catch((err) => isActive && setError(getErrorMessage(err)))
      .finally(() => isActive && setIsLoading(false))
    return () => {
      isActive = false
    }
  }, [])

  // Xóa liên hệ rồi cập nhật danh bạ theo dữ liệu server trả về
  const removeContact = useCallback(async (contactId: string) => {
    setGroups(mapContactGroups(await contactApi.removeContact(contactId)))
  }, [])

  // Tải lại danh bạ ngầm khi server báo có thay đổi, lỗi thì giữ nguyên danh sách cũ
  const reload = useCallback(async () => {
    try {
      setGroups(mapContactGroups(await contactApi.getContacts()))
    } catch {
      // giữ danh sách hiện tại
    }
  }, [])

  // Chặn hoặc bỏ chặn liên hệ, trả về true nếu giờ đang chặn
  const toggleBlock = useCallback(async (contactId: string) => {
    const blocked = await userApi.toggleBlock(contactId)
    setBlockedIds((current) => (blocked ? [...current, contactId] : current.filter((id) => id !== contactId)))
    return blocked
  }, [])

  return { groups, blockedIds, error, isLoading, removeContact, toggleBlock, reload }
}
