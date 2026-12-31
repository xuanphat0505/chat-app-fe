import { Alert, Form, Modal } from 'antd'
import { useState } from 'react'
import { Button } from '@/components/atoms'
import { PasswordInput } from '@/components/molecules/form'
import { getErrorMessage } from '@/utils/getErrorMessage'

interface PasswordConfirmModalProps {
  open: boolean
  title: string
  description: string
  confirmLabel: string
  // Nhận mật khẩu đã nhập, ném lỗi khi server từ chối để hộp thoại hiện lỗi và giữ nguyên
  onConfirm: (password: string) => Promise<void>
  onClose: () => void
}

// Hộp thoại yêu cầu nhập lại mật khẩu trước thao tác làm yếu bảo mật; lỗi từ server hiện ngay trong hộp thoại
export function PasswordConfirmModal({ open, title, description, confirmLabel, onConfirm, onClose }: PasswordConfirmModalProps) {
  const [form] = Form.useForm<{ password: string }>()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Gửi mật khẩu cho nơi gọi, thành công thì đóng
  const handleFinish = async ({ password }: { password: string }) => {
    setLoading(true)
    setError(null)
    try {
      await onConfirm(password)
      onClose()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} title={title} footer={null} onCancel={onClose} width={400} afterClose={() => { form.resetFields(); setError(null) }}>
      <p className="mb-4 text-sm text-text">{description}</p>
      {error && <Alert type="error" showIcon className="mb-4" title={error} />}
      <Form form={form} layout="vertical" requiredMark={false} onFinish={handleFinish}>
        <Form.Item name="password" label="Mật khẩu hiện tại" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}>
          <PasswordInput placeholder="Nhập mật khẩu hiện tại" autoComplete="current-password" />
        </Form.Item>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button type="submit" loading={loading}>
            {confirmLabel}
          </Button>
        </div>
      </Form>
    </Modal>
  )
}
