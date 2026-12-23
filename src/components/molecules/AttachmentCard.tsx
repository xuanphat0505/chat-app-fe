import { Download, Paperclip, MoreHorizontalIcon } from 'lucide-react';
import { IconButton } from '@/components/atoms';

interface AttachmentCardProps {
  fileName: string;
  fileSize: string;
  onDownload?: () => void;
  onMoreOptions?: () => void;
}

// Thẻ file đính kèm gồm tên file, dung lượng và nút tải xuống
export function AttachmentCard({ fileName, fileSize, onDownload, onMoreOptions }: AttachmentCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-line p-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary">
        <Paperclip className="size-4" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-emphasis">{fileName}</p>
        <p className="text-xs text-text">{fileSize}</p>
      </div>
      <div className="">
        <IconButton size="sm" label={`Tải ${fileName}`} icon={<Download className="size-4" />} onClick={onDownload} />
        <IconButton
          size="sm"
          label={`Thêm tùy chọn`}
          icon={<MoreHorizontalIcon className="size-4" />}
          onClick={onMoreOptions}
        />
      </div>
    </div>
  );
}
