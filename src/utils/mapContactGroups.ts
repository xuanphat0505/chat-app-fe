import type { ApiContactGroup, ContactGroup } from '@/types/contact'

// Chuyển danh sách nhóm liên hệ từ API sang kiểu dùng trong giao diện
export function mapContactGroups(apiGroups: ApiContactGroup[]): ContactGroup[] {
  return apiGroups.map((group) => ({
    letter: group.contactLetter,
    contacts: group.contactList.map((contact) => ({ id: contact._id, name: contact.username, avatarUrl: contact.avatar })),
  }))
}
