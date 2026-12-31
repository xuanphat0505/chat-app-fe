// Giới hạn tệp đính kèm, khớp với giới hạn của server
export const MAX_ATTACHMENTS = 10
export const MAX_ATTACHMENT_MB = 5

// Các cảm xúc có thể thả vào một tin nhắn
export const REACTION_ICONS = ['👍', '❤️', '😂', '😮', '😢', '😡']

// Thời lượng tối đa và tối thiểu của một tin thoại tính bằng giây, mức tối đa khớp với server
export const MAX_VOICE_SECONDS = 300
export const MIN_VOICE_SECONDS = 1

// Số cột sóng âm lưu kèm mỗi tin thoại và số cột hiện khi đang ghi
export const WAVEFORM_BARS = 40
export const LIVE_WAVEFORM_BARS = 32
