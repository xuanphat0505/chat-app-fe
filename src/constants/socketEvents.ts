// Tên các sự kiện socket mà server gửi xuống client
export const SOCKET_EVENTS = {
  addedContact: 'addedContact',
  contactAccepted: 'contactAccepted',
  contactDeleted: 'contactDeleted',
  missedCallNotification: 'missedCallNotification',
  broadcastNotification: 'broadcastNotification',
  sendMessage: 'sendMessage',
  updateChatList: 'updateChatList',
  readMessage: 'readMessage',
  typing: 'typing',
  stopTyping: 'stopTyping',
  changeStatus: 'changeStatus',
  reactMessage: 'reactMessage',
  revokeMessage: 'revokeMessage',
  pinnedMessage: 'pinnedMessage',
  blockedByUser: 'blockedByUser',
  unblockedByUser: 'unblockedByUser',
  callUser: 'callUser',
  callStarted: 'callStarted',
  answerCall: 'answerCall',
  callEnded: 'callEnded',
  callFailed: 'callFailed',
  sessionRevoked: 'sessionRevoked',
} as const

// Tên các sự kiện client gửi lên server
export const SOCKET_EMIT = {
  typing: 'typing',
  stopTyping: 'stopTyping',
  callUser: 'callUser',
  answerCall: 'answerCall',
  rejectCall: 'rejectCall',
  endCall: 'endCall',
} as const
