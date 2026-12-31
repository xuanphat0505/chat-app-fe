import { Dropdown, message, type MenuProps } from 'antd';
import { Download, ExternalLink, Link, MoreHorizontalIcon, Paperclip } from 'lucide-react';
import { IconButton } from '@/components/atoms';

interface AttachmentCardProps {
  fileName: string;
  fileSize: string;
  // Đường dẫn tệp, có thì mới hiện menu mở tab mới và sao chép liên kết
  url?: string;
  onDownload?: () => void;
}

// Sao chép liên kết tệp vào clipboard và báo kết quả
async function copyLink(url: string) {
  try {
    await navigator.clipboard.writeText(url);
    message.success('Đã sao chép liên kết');
  } catch {
    message.error('Không thể sao chép liên kết');
  }
}

// Thẻ file đính kèm gồm tên file, dung lượng, nút tải xuống và menu mở tab mới hoặc sao chép liên kết
export function AttachmentCard({ fileName, fileSize, url, onDownload }: AttachmentCardProps) {
  const menuItems: MenuProps['items'] = url
    ? [
        { key: 'open', label: 'Mở trong tab mới', icon: <ExternalLink className="size-4" />, onClick: () => window.open(url, '_blank', 'noopener,noreferrer') },
        { key: 'copy', label: 'Sao chép liên kết', icon: <Link className="size-4" />, onClick: () => copyLink(url) },
      ]
    : [];

  return (
    <div className="flex items-center gap-3 rounded-md border border-line p-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary">
        <Paperclip className="size-4" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-emphasis">{fileName}</p>
        <p className="text-xs text-text">{fileSize}</p>
      </div>
      <div className="flex items-center">
        <IconButton size="sm" label={`Tải ${fileName}`} icon={<Download className="size-4" />} onClick={onDownload} />
        {url && (
          <Dropdown trigger={['click']} placement="bottomRight" menu={{ items: menuItems }}>
            <IconButton size="sm" label="Thêm tùy chọn" icon={<MoreHorizontalIcon className="size-4" />} />
          </Dropdown>
        )}
      </div>
    </div>
  );
}
