import { Alert, Form, message } from 'antd'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '@/apis/authApi'
import { Button, Input } from '@/components/atoms'
import { PasswordInput } from '@/components/molecules'
import { MIN_PASSWORD_LENGTH } from '@/constants/auth'
import { ROUTES } from '@/constants/routes'
import { getErrorMessage } from '@/utils/getErrorMessage'

interface RequestValues {
  email: string
}

interface ResetValues {
  otp: string
  newPassword: string
  confirmPassword: string
}

// Bước nhập email để nhận mã OTP
function RequestStep({ onSent }: { onSent: (email: string) => void }) {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Gửi email lên server xin mã OTP, thành công thì chuyển sang bước nhập mã
  const handleFinish = async ({ email }: RequestValues) => {
    setLoading(true)
    setError(null)
    try {
      await authApi.forgotPassword(email)
      onSent(email)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {error && <Alert type="error" showIcon className="mb-4" title={error} />}
      <Form<RequestValues> layout="vertical" requiredMark={false} onFinish={handleFinish}>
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
        <Button type="submit" fullWidth loading={loading}>
          Gửi mã xác nhận
        </Button>
      </Form>
    </>
  )
}

// Bước nhập mã OTP và mật khẩu mới
function ResetStep({ email, onBack }: { email: string; onBack: () => void }) {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Gửi mã OTP và mật khẩu mới lên server, thành công thì về trang đăng nhập
  const handleFinish = async (values: ResetValues) => {
    setLoading(true)
    setError(null)
    try {
      await authApi.resetPassword({ email, ...values })
      message.success('Đặt lại mật khẩu thành công, hãy đăng nhập')
      navigate(ROUTES.login, { replace: true })
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  // Xin gửi lại mã OTP
  const handleResend = async () => {
    setError(null)
    try {
      await authApi.forgotPassword(email)
      setInfo('Đã gửi lại mã xác nhận, vui lòng kiểm tra email')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <>
      {error && <Alert type="error" showIcon className="mb-4" title={error} />}
      {info && <Alert type="success" showIcon className="mb-4" title={info} />}
      <p className="mb-4 text-center text-sm text-secondary">Nếu email {email} đã đăng ký, mã xác nhận sẽ được gửi tới đó.</p>
      <Form<ResetValues> layout="vertical" requiredMark={false} onFinish={handleFinish}>
        <Form.Item name="otp" label="Mã xác nhận" rules={[{ required: true, message: 'Vui lòng nhập mã xác nhận' }]}>
          <Input placeholder="Nhập mã gồm 6 chữ số" autoComplete="one-time-code" inputMode="numeric" />
        </Form.Item>
        <Form.Item
          name="newPassword"
          label="Mật khẩu mới"
          rules={[
            { required: true, message: 'Vui lòng nhập mật khẩu mới' },
            { min: MIN_PASSWORD_LENGTH, message: `Mật khẩu tối thiểu ${MIN_PASSWORD_LENGTH} ký tự` },
          ]}
        >
          <PasswordInput placeholder="Nhập mật khẩu mới" autoComplete="new-password" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="Nhập lại mật khẩu"
          dependencies={['newPassword']}
          rules={[
            { required: true, message: 'Vui lòng nhập lại mật khẩu' },
            ({ getFieldValue }) => ({
              validator: (_, value) =>
                !value || getFieldValue('newPassword') === value ? Promise.resolve() : Promise.reject(new Error('Mật khẩu nhập lại không khớp')),
            }),
          ]}
        >
          <PasswordInput placeholder="Nhập lại mật khẩu mới" autoComplete="new-password" />
        </Form.Item>
        <Button type="submit" fullWidth loading={loading}>
          Đặt lại mật khẩu
        </Button>
      </Form>
      <div className="mt-4 flex justify-between text-sm">
        <button type="button" onClick={onBack} className="cursor-pointer text-secondary hover:text-primary">
          Đổi email
        </button>
        <button type="button" onClick={handleResend} className="cursor-pointer text-primary hover:underline">
          Gửi lại mã
        </button>
      </div>
    </>
  )
}

// Biểu mẫu quên mật khẩu gồm hai bước: xin mã OTP qua email rồi đặt mật khẩu mới
export function ForgotPasswordForm() {
  const [email, setEmail] = useState<string | null>(null)

  return email ? <ResetStep email={email} onBack={() => setEmail(null)} /> : <RequestStep onSent={setEmail} />
}
