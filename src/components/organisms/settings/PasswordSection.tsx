import { Modal } from 'antd'
import { useState } from 'react'
import { Button } from '@/components/atoms'
import { SectionHeader, SettingRow } from '@/components/molecules'
import { ChangePasswordForm } from './ChangePasswordForm'

// Mục mật khẩu: một dòng gọn, bấm nút mới mở form đổi mật khẩu trong hộp thoại để không chiếm chỗ của các tùy chọn khác
export function PasswordSection() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <SectionHeader title="Mật khẩu" />
      <SettingRow
        title="Mật khẩu đăng nhập"
        description="Đổi mật khẩu sẽ đăng xuất các thiết bị khác"
        control={
          <Button size="sm" variant="outline" onClick={() => setIsOpen(true)}>
            Đổi mật khẩu
          </Button>
        }
      />
      <Modal open={isOpen} title="Đổi mật khẩu" footer={null} onCancel={() => setIsOpen(false)} width={400}>
        <ChangePasswordForm onDone={() => setIsOpen(false)} />
      </Modal>
    </div>
  )
}
