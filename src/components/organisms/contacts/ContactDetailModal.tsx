import { Modal, Spin } from 'antd'
import { Mail, MapPin, Quote } from 'lucide-react'
import { useEffect, useState } from 'react'
import { userApi } from '@/apis/userApi'
import { Avatar } from '@/components/atoms'
import { InfoRow } from '@/components/molecules'
import type { UserProfile } from '@/types/profile'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { mapApiProfile } from '@/utils/mapApiProfile'

interface ContactDetailModalProps {
  contactId: string
  onClose: () => void
}

const EMPTY_TEXT = 'Chưa cập nhật'

// Hộp thoại xem hồ sơ của một liên hệ, dữ liệu lấy từ server khi mở
export function ContactDetailModal({ contactId, onClose }: ContactDetailModalProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isActive = true
    userApi
      .getContactProfile(contactId)
      .then((apiUser) => isActive && setProfile(mapApiProfile(apiUser)))
      .catch((err) => isActive && setError(getErrorMessage(err)))
    return () => {
      isActive = false
    }
  }, [contactId])

  // Chọn nội dung theo trạng thái tải
  const renderBody = () => {
    if (error) return <p className="text-sm text-danger">{error}</p>
    if (!profile) return <Spin className="w-full py-6" />
    return (
      <div className="flex flex-col items-center gap-4">
        <Avatar name={profile.name} src={profile.avatarUrl} size="lg" />
        <h3 className="text-lg font-semibold text-emphasis">{profile.name}</h3>
        <div className="flex w-full flex-col gap-3">
          <InfoRow icon={<Mail className="size-4" />} text={profile.email || EMPTY_TEXT} />
          <InfoRow icon={<MapPin className="size-4" />} text={profile.location || EMPTY_TEXT} />
          <InfoRow icon={<Quote className="size-4" />} text={profile.slogan || EMPTY_TEXT} />
        </div>
      </div>
    )
  }

  return (
    <Modal open title="Thông tin liên hệ" footer={null} onCancel={onClose} width={380}>
      {renderBody()}
    </Modal>
  )
}
