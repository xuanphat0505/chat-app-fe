import { Alert, Form, Input as AntInput, message, Modal } from 'antd'
import { useState } from 'react'
import { userApi } from '@/apis/userApi'
import { Button, Input } from '@/components/atoms'
import { AvatarUpload } from '@/components/molecules'
import type { ApiUser } from '@/types/auth'
import type { UserProfile } from '@/types/profile'
import { getErrorMessage } from '@/utils/getErrorMessage'

const MAX_AVATAR_SIZE_MB = 5

interface EditProfileValues {
  username: string
  location: string
  slogan: string
}

interface EditProfileModalProps {
  profile: UserProfile
  onClose: () => void
  onSaved: (apiUser: ApiUser) => void
}

// Hộp thoại chỉnh sửa hồ sơ: đổi ảnh đại diện, tên, địa điểm và slogan, lưu xong trả hồ sơ mới cho component cha
export function EditProfileModal({ profile, onClose, onSaved }: EditProfileModalProps) {
  const [form] = Form.useForm<EditProfileValues>()
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Chỉ nhận ảnh không quá giới hạn dung lượng của server
  const handleSelectAvatar = (file: File) => {
    if (file.size > MAX_AVATAR_SIZE_MB * 1024 * 1024) {
      message.error(`Ảnh không được vượt quá ${MAX_AVATAR_SIZE_MB}MB`)
      return
    }
    setAvatarFile(file)
  }

  // Tải ảnh mới lên trước nếu có, sau đó lưu thông tin để nhận hồ sơ đã cập nhật đầy đủ
  const handleFinish = async (values: EditProfileValues) => {
    setLoading(true)
    setError(null)
    try {
      if (avatarFile) await userApi.updateAvatar(avatarFile)
      const apiUser = await userApi.updateInfo({
        username: values.username.trim(),
        location: values.location?.trim() ?? '',
        slogan: values.slogan?.trim() ?? '',
      })
      onSaved(apiUser)
      message.success('Đã cập nhật hồ sơ')
      onClose()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open title="Chỉnh sửa hồ sơ" footer={null} onCancel={onClose} maskClosable={!loading} width={420}>
      <div className="flex flex-col gap-4 pt-2">
        <AvatarUpload name={profile.name} currentUrl={profile.avatarUrl} file={avatarFile} onSelect={handleSelectAvatar} />
        {error && <Alert type="error" showIcon title={error} />}
        <Form<EditProfileValues>
          form={form}
          layout="vertical"
          requiredMark={false}
          initialValues={{ username: profile.name, location: profile.location ?? '', slogan: profile.slogan ?? '' }}
          onFinish={handleFinish}
        >
          <Form.Item name="username" label="Tên hiển thị" rules={[{ required: true, whitespace: true, message: 'Vui lòng nhập tên hiển thị' }]}>
            <Input placeholder="Nhập tên hiển thị" />
          </Form.Item>
          <Form.Item name="location" label="Địa điểm">
            <Input placeholder="Ví dụ: TP. Hồ Chí Minh, Việt Nam" />
          </Form.Item>
          <Form.Item name="slogan" label="Slogan">
            <AntInput.TextArea rows={3} placeholder="Giới thiệu ngắn về bạn" />
          </Form.Item>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose} disabled={loading}>
              Hủy
            </Button>
            <Button type="submit" loading={loading}>
              Lưu thay đổi
            </Button>
          </div>
        </Form>
      </div>
    </Modal>
  )
}
