import { useCallback, useEffect, useState } from 'react'
import { userApi } from '@/apis/userApi'
import { MIN_SEARCH_LENGTH, SEARCH_DEBOUNCE_MS } from '@/constants/contact'
import type { SearchedUser } from '@/types/contact'
import { getErrorMessage } from '@/utils/getErrorMessage'

// Kết quả của một lần tìm, gắn với từ khóa đã dùng để biết kết quả còn khớp ô nhập hay không
interface SearchOutcome {
  keyword: string
  users: SearchedUser[]
  error: string | null
}

// Tìm người dùng theo tên với độ trễ sau lần gõ cuối, chỉ gọi API khi từ khóa đủ dài
export function useUserSearch(keyword: string) {
  const [outcome, setOutcome] = useState<SearchOutcome | null>(null)
  const trimmed = keyword.trim()
  const isReady = trimmed.length >= MIN_SEARCH_LENGTH

  useEffect(() => {
    if (!isReady) return
    let isActive = true
    const timer = setTimeout(() => {
      userApi
        .searchUsers(trimmed)
        .then((list) => {
          const users = list.map((user) => ({ id: user._id, name: user.username, avatarUrl: user.avatar, isFriend: user.isFriend, isPending: user.isPending }))
          if (isActive) setOutcome({ keyword: trimmed, users, error: null })
        })
        .catch((err) => isActive && setOutcome({ keyword: trimmed, users: [], error: getErrorMessage(err) }))
    }, SEARCH_DEBOUNCE_MS)
    return () => {
      isActive = false
      clearTimeout(timer)
    }
  }, [trimmed, isReady])

  // Đánh dấu một người đã được gửi lời mời để nút chuyển sang trạng thái đang chờ
  const markPending = useCallback((userId: string) => {
    setOutcome((current) => current && { ...current, users: current.users.map((user) => (user.id === userId ? { ...user, isPending: true } : user)) })
  }, [])

  const isCurrent = isReady && outcome?.keyword === trimmed
  return {
    results: isCurrent ? outcome.users : [],
    error: isCurrent ? outcome.error : null,
    isLoading: isReady && !isCurrent,
    isReady,
    markPending,
  }
}
