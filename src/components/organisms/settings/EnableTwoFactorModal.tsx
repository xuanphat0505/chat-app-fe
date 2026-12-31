import { Alert, Form, Modal, message } from 'antd';
import { useState } from 'react';
import { Button, Input } from '@/components/atoms';
import { useStartTwoFactorMutation, useVerifyTwoFactorMutation } from '@/queries/useSecurityMutations';
import { getErrorMessage } from '@/utils/getErrorMessage';

interface EnableTwoFactorModalProps {
  open: boolean;
  onClose: () => void;
}

// Hộp thoại nhập mã OTP đã gửi tới email để hoàn tất bật 2FA, có nút gửi lại mã
export function EnableTwoFactorModal({ open, onClose }: EnableTwoFactorModalProps) {
  const [form] = Form.useForm<{ code: string }>();
  const [error, setError] = useState<string | null>(null);
  const verify = useVerifyTwoFactorMutation();
  const resend = useStartTwoFactorMutation();

  // Gửi mã lên server, đúng thì đóng hộp thoại
  const handleFinish = async ({ code }: { code: string }) => {
    setError(null);
    try {
      await verify.mutateAsync(code.trim());
      message.success('Đã bật xác thực hai lớp');
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  // Xin server gửi lại mã mới
  const handleResend = async () => {
    setError(null);
    try {
      await resend.mutateAsync();
      message.success('Đã gửi lại mã xác thực');
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <Modal
      open={open}
      title="Bật xác thực hai lớp"
      footer={null}
      onCancel={onClose}
      width={400}
      afterClose={() => {
        form.resetFields();
        setError(null);
      }}
    >
      <p className="mb-4 text-sm text-text">
        Chúng tôi đã gửi mã xác thực 6 chữ số tới email của bạn. Nhập mã để hoàn tất.
      </p>
      {error && <Alert type="error" showIcon className="mb-4" title={error} />}
      <Form form={form} layout="vertical" requiredMark={false} onFinish={handleFinish}>
        <Form.Item name="code" label="Mã xác thực" rules={[{ required: true, message: 'Vui lòng nhập mã xác thực' }]}>
          <Input placeholder="Nhập mã 6 chữ số" autoComplete="one-time-code" inputMode="numeric" maxLength={6} />
        </Form.Item>
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleResend}
            disabled={resend.isPending}
            className="cursor-pointer text-sm text-primary hover:underline disabled:opacity-50"
          >
            Gửi lại mã
          </button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button type="submit" loading={verify.isPending}>
              Xác nhận
            </Button>
          </div>
        </div>
      </Form>
    </Modal>
  );
}
