// Tên các sự kiện socket mà server gửi xuống client
export const SOCKET_EVENTS = {
  addedContact: 'addedContact',
  contactAccepted: 'contactAccepted',
  contactDeleted: 'contactDeleted',
  missedCallNotification: 'missedCallNotification',
  broadcastNotification: 'broadcastNotification',
} as const
