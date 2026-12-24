// Một liên hệ trong danh bạ
export interface Contact {
  id: string
  name: string
  avatarUrl?: string
}

// Nhóm liên hệ theo chữ cái đầu của tên
export interface ContactGroup {
  letter: string
  contacts: Contact[]
}

// Nhóm liên hệ do server trả về
export interface ApiContactGroup {
  contactLetter: string
  contactList: { _id: string; username: string; avatar?: string }[]
}

// Người dùng trong kết quả tìm kiếm, kèm trạng thái quan hệ với mình
export interface SearchedUser {
  id: string
  name: string
  avatarUrl?: string
  isFriend: boolean
  isPending: boolean
}

// Người dùng trong kết quả tìm kiếm do server trả về
export interface ApiSearchedUser {
  _id: string
  username: string
  avatar?: string
  isFriend: boolean
  isPending: boolean
}
