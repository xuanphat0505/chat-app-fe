import { Alert, Form } from 'antd'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Checkbox, Input } from '@/components/atoms'
import { PasswordInput, SocialLoginRow } from '@/components/molecules'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/utils/getErrorMessage'
import { OtpForm } from './OtpForm'

interface LoginValues {
  email: string
  password: string
  remember: boolean
}

// Biểu mẫu đăng nhập: gọi API, hiện lỗi từ server, và chuyển sang bước nhập OTP khi server yêu cầu
export function LoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [otpChallenge, setOtpChallenge] = useState<{ email: string; challengeToken: string } | null>(null)

  // Chuyển về trang chủ sau khi đăng nhập xong
  const goHome = () => navigate(ROUTES.home, { replace: true })

  // Gửi thông tin đăng nhập lên server rồi rẽ nhánh theo kết quả
  const handleFinish = async ({ email, password }: LoginValues) => {
    setLoading(true)
    setError(null)
    try {
      const result = await login(email, password)
      if (result.requires2FA) setOtpChallenge({ email: result.email, challengeToken: result.challengeToken })
      else goHome()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  if (otpChallenge) return <OtpForm {...otpChallenge} onVerified={goHome} onBack={() => setOtpChallenge(null)} />

  return (
    <>
      {error && <Alert type="error" showIcon className="mb-4" title={error} />}
      <Form<LoginValues> layout="vertical" requiredMark={false} initialValues={{ remember: true }} onFinish={handleFinish}>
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
        <Form.Item name="password" label="Mật khẩu" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}>
          <PasswordInput placeholder="Nhập mật khẩu" autoComplete="current-password" />
        </Form.Item>
        <div className="mb-6 flex items-center justify-between text-sm">
          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox label="Ghi nhớ đăng nhập" />
          </Form.Item>
          <Link to={ROUTES.forgotPassword} className="text-secondary hover:text-primary">
            Quên mật khẩu?
          </Link>
        </div>
        <Button type="submit" fullWidth loading={loading}>
          Đăng nhập
        </Button>
        <SocialLoginRow label="Đăng nhập với" />
      </Form>
    </>
  )
}
