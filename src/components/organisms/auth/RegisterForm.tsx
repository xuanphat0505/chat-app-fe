import { Alert, Form, message } from 'antd'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input } from '@/components/atoms'
import { PasswordInput } from '@/components/molecules'
import { MIN_PASSWORD_LENGTH } from '@/constants/auth'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/utils/getErrorMessage'

interface RegisterValues {
  email: string
  username: string
  password: string
  confirmPassword: string
}

// Biểu mẫu đăng ký: kiểm tra dữ liệu, gọi API tạo tài khoản, thành công thì chuyển sang trang đăng nhập
export function RegisterForm() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Gửi thông tin đăng ký lên server, thành công thì báo và chuyển sang trang đăng nhập
  const handleFinish = async ({ email, username, password }: RegisterValues) => {
    setLoading(true)
    setError(null)
    try {
      await register({ email, username, password })
      message.success('Đăng ký thành công, hãy đăng nhập')
      navigate(ROUTES.login, { replace: true })
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {error && <Alert type="error" showIcon className="mb-4" title={error} />}
    <Form<RegisterValues> layout="vertical" requiredMark={false} onFinish={handleFinish}>
      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: 'Vui lòng nhập email' },
          { type: 'email', message: 'Email không hợp lệ' },
        ]}
      >
        <Input placeholder="Nhập email" autoComplete="email" />
      </Form.Item>
      <Form.Item name="username" label="Tên người dùng" rules={[{ required: true, message: 'Vui lòng nhập tên người dùng' }]}>
        <Input placeholder="Nhập tên người dùng" autoComplete="username" />
      </Form.Item>
      <Form.Item
        name="password"
        label="Mật khẩu"
        rules={[
          { required: true, message: 'Vui lòng nhập mật khẩu' },
          { min: MIN_PASSWORD_LENGTH, message: `Mật khẩu tối thiểu ${MIN_PASSWORD_LENGTH} ký tự` },
        ]}
      >
        <PasswordInput placeholder="Nhập mật khẩu" autoComplete="new-password" />
      </Form.Item>
      <Form.Item
        name="confirmPassword"
        label="Nhập lại mật khẩu"
        dependencies={['password']}
        rules={[
          { required: true, message: 'Vui lòng nhập lại mật khẩu' },
          ({ getFieldValue }) => ({
            validator: (_, value) =>
              !value || getFieldValue('password') === value ? Promise.resolve() : Promise.reject(new Error('Mật khẩu nhập lại không khớp')),
          }),
        ]}
      >
        <PasswordInput placeholder="Nhập lại mật khẩu" autoComplete="new-password" />
      </Form.Item>
      <Button type="submit" fullWidth loading={loading}>
        Đăng ký
      </Button>
    </Form>
    </>
  )
}
