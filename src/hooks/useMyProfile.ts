import { useEffect, useState } from 'react'
import { userApi } from '@/apis/userApi'
import type { ApiUser } from '@/types/auth'
import type { UserProfile } from '@/types/profile'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { mapApiProfile } from '@/utils/mapApiProfile'

// Tải hồ sơ của người đang đăng nhập từ server khi panel được mở
export function useMyProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isActive = true
    userApi
      .getMe()
      .then((apiUser) => isActive && setProfile(mapApiProfile(apiUser)))
      .catch((err) => isActive && setError(getErrorMessage(err)))
    return () => {
      isActive = false
    }
  }, [])

  // Ghi đè hồ sơ đang hiển thị bằng dữ liệu mới từ server sau khi chỉnh sửa
  const applyApiUser = (apiUser: ApiUser) => setProfile(mapApiProfile(apiUser))

  return { profile, error, isLoading: !profile && !error, applyApiUser }
}
