// Id của phần tử bong bóng, dùng để cuộn tới đúng tin
export const getMessageElementId = (messageId: string) => `message-${messageId}`

// Cuộn mượt tới một tin đang có trên màn hình, trả về false khi tin chưa được tải
export function scrollToMessage(messageId: string): boolean {
  const element = document.getElementById(getMessageElementId(messageId))
  element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  return element !== null
}
