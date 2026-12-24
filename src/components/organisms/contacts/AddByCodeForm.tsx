import { Alert, Form, message } from 'antd'
import { useState } from 'react'
import { contactApi } from '@/apis/contactApi'
import { Button, Input } from '@/components/atoms'
import { getErrorMessage } from '@/utils/getErrorMessage'

interface AddByCodeFormProps {
  onDone: () => void
}

// Biểu mẫu gửi lời mời kết bạn bằng mã người dùng
export function AddByCodeForm({ onDone }: AddByCodeFormProps) {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Gửi lời mời, thành công thì báo xong để đóng hộp thoại
  const handleFinish = async ({ code }: { code: string }) => {
    setLoading(true)
    setError(null)
    try {
      await contactApi.addContact(code.trim())
      message.success('Đã gửi lời mời kết bạn')
      onDone()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <p className="mb-4 text-sm text-text">Nhập mã kết bạn của người bạn muốn thêm. Họ sẽ nhận được lời mời để chấp nhận.</p>
      {error && <Alert type="error" showIcon className="mb-4" title={error} />}
      <Form layout="vertical" requiredMark={false} onFinish={handleFinish}>
        <Form.Item name="code" label="Mã kết bạn" rules={[{ required: true, whitespace: true, message: 'Vui lòng nhập mã kết bạn' }]}>
          <Input placeholder="Nhập mã kết bạn" />
        </Form.Item>
        <Button type="submit" fullWidth loading={loading}>
          Gửi lời mời
        </Button>
      </Form>
    </>
  )
}
