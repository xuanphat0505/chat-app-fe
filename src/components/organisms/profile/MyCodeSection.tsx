import { message, Modal } from 'antd';
import { Copy, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { userApi } from '@/apis/userApi';
import { IconButton } from '@/components/atoms';
import { getErrorMessage } from '@/utils/getErrorMessage';

interface MyCodeSectionProps {
  initialCode?: string;
}

// Mã kết bạn của tôi: sao chép để chia sẻ hoặc đặt lại, mã cũ sẽ không còn dùng được
export function MyCodeSection({ initialCode }: MyCodeSectionProps) {
  const [code, setCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [modal, modalHolder] = Modal.useModal();

  // Chép mã vào bộ nhớ tạm và báo kết quả
  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      message.success('Đã sao chép mã kết bạn');
    } catch {
      message.error('Không sao chép được, hãy chép thủ công');
    }
  };

  // Gọi server đặt mã mới và hiển thị mã đó
  const regenerate = async () => {
    setLoading(true);
    try {
      setCode(await userApi.regenerateCode());
      message.success('Đã đặt lại mã kết bạn');
    } catch (err) {
      message.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Hỏi xác nhận vì người đang giữ mã cũ sẽ không thêm bạn được nữa
  const confirmRegenerate = () => {
    modal.confirm({
      title: 'Đặt lại mã kết bạn?',
      content: 'Mã cũ sẽ không còn dùng được. Những người đã kết bạn với bạn không bị ảnh hưởng.',
      okText: 'Đặt lại',
      cancelText: 'Hủy',
      onOk: regenerate,
    });
  };

  return (
    <div className="flex items-center gap-2">
      <span className="flex-1 truncate font-mono text-sm tracking-wider text-emphasis">{code ?? 'Chưa có mã'}</span>
      <IconButton size="sm" label="Sao chép mã" icon={<Copy className="size-4" />} onClick={handleCopy} disabled={!code} />
      <IconButton size="sm" label="Đặt lại mã" icon={<RefreshCw className="size-4" />} onClick={confirmRegenerate} loading={loading} />
      {modalHolder}
    </div>
  );
}
