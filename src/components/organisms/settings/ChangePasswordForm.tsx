import { Alert, Form, message } from 'antd'
import { useState } from 'react'
import { authApi } from '@/apis/authApi'
import { Button } from '@/components/atoms'
import { PasswordInput } from '@/components/molecules'
import { MIN_PASSWORD_LENGTH } from '@/constants/auth'
import { getErrorMessage } from '@/utils/getErrorMessage'

interface ChangePasswordValues {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}

interface ChangePasswordFormProps {
  // Gọi sau khi đổi mật khẩu thành công, để hộp thoại chứa form tự đóng
  onDone?: () => void
}

// Biểu mẫu đổi mật khẩu cho người đang đăng nhập, thành công thì xóa trắng các ô nhập
export function ChangePasswordForm({ onDone }: ChangePasswordFormProps) {
  const [form] = Form.useForm<ChangePasswordValues>()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Gửi mật khẩu cũ và mới lên server
  const handleFinish = async ({ oldPassword, newPassword }: ChangePasswordValues) => {
    setLoading(true)
    setError(null)
    try {
      await authApi.changePassword({ oldPassword, newPassword })
      message.success('Đổi mật khẩu thành công')
      form.resetFields()
      onDone?.()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {error && <Alert type="error" showIcon className="mb-4" title={error} />}
      <Form<ChangePasswordValues> form={form} layout="vertical" requiredMark={false} onFinish={handleFinish}>
        <Form.Item name="oldPassword" label="Mật khẩu hiện tại" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu hiện tại' }]}>
          <PasswordInput autoComplete="current-password" />
        </Form.Item>
        <Form.Item
          name="newPassword"
          label="Mật khẩu mới"
          rules={[
            { required: true, message: 'Vui lòng nhập mật khẩu mới' },
            { min: MIN_PASSWORD_LENGTH, message: `Mật khẩu tối thiểu ${MIN_PASSWORD_LENGTH} ký tự` },
          ]}
        >
          <PasswordInput autoComplete="new-password" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="Nhập lại mật khẩu mới"
          dependencies={['newPassword']}
          rules={[
            { required: true, message: 'Vui lòng nhập lại mật khẩu' },
            ({ getFieldValue }) => ({
              validator: (_, value) =>
                !value || getFieldValue('newPassword') === value ? Promise.resolve() : Promise.reject(new Error('Mật khẩu nhập lại không khớp')),
            }),
          ]}
        >
          <PasswordInput autoComplete="new-password" />
        </Form.Item>
        <Button type="submit" fullWidth loading={loading}>
          Đổi mật khẩu
        </Button>
      </Form>
    </>
  )
}
