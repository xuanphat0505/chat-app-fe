import { Modal, Tabs } from 'antd'
import { AddByCodeForm } from './AddByCodeForm'
import { AddBySearch } from './AddBySearch'

interface AddContactModalProps {
  onClose: () => void
}

// Hộp thoại thêm liên hệ với hai cách: tìm theo tên hoặc nhập mã kết bạn
export function AddContactModal({ onClose }: AddContactModalProps) {
  const items = [
    { key: 'search', label: 'Tìm theo tên', children: <AddBySearch /> },
    { key: 'code', label: 'Nhập mã', children: <AddByCodeForm onDone={onClose} /> },
  ]

  return (
    <Modal open title="Thêm liên hệ" footer={null} onCancel={onClose} width={420}>
      <Tabs items={items} />
    </Modal>
  )
}
