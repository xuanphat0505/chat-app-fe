import { Alert, Form } from 'antd'
import { useState } from 'react'
import { authApi } from '@/apis/authApi'
import { Button, Input } from '@/components/atoms'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/utils/getErrorMessage'

interface OtpFormProps {
  email: string
  // Token do bước đăng nhập đúng mật khẩu cấp, được đổi mới mỗi lần gửi lại mã
  challengeToken: string
  onVerified: () => void
  onBack: () => void
}

// Bước nhập mã OTP khi đăng nhập cần xác thực thêm, có nút gửi lại mã và quay lại
export function OtpForm({ email, challengeToken: initialToken, onVerified, onBack }: OtpFormProps) {
  const { verifyOtp } = useAuth()
  const [challengeToken, setChallengeToken] = useState(initialToken)
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Gửi mã OTP lên server, đúng thì báo cho form cha, sai thì hiện lỗi
  const handleFinish = async ({ otp }: { otp: string }) => {
    setLoading(true)
    setError(null)
    try {
      await verifyOtp(challengeToken, otp)
      onVerified()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  // Yêu cầu server gửi lại mã OTP
  const handleResend = async () => {
    setError(null)
    try {
      const { message, challengeToken: nextToken } = await authApi.resendOtp(challengeToken)
      setChallengeToken(nextToken)
      setInfo(message)
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <>
      {error && <Alert type="error" showIcon className="mb-4" title={error} />}
      {info && <Alert type="success" showIcon className="mb-4" title={info} />}
      <p className="mb-4 text-center text-sm text-secondary">Nhập mã xác thực đã gửi tới {email}</p>
      <Form layout="vertical" requiredMark={false} onFinish={handleFinish}>
        <Form.Item name="otp" label="Mã OTP" rules={[{ required: true, message: 'Vui lòng nhập mã OTP' }]}>
          <Input placeholder="Nhập mã OTP" autoComplete="one-time-code" inputMode="numeric" />
        </Form.Item>
        <Button type="submit" fullWidth loading={loading}>
          Xác nhận
        </Button>
      </Form>
      <div className="mt-4 flex justify-between text-sm">
        <button type="button" onClick={onBack} className="cursor-pointer text-secondary hover:text-primary">
          Quay lại
        </button>
        <button type="button" onClick={handleResend} className="cursor-pointer text-primary hover:underline">
          Gửi lại mã
        </button>
      </div>
    </>
  )
}
