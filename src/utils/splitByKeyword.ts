// Tách văn bản thành các đoạn khớp và không khớp từ khóa (không phân biệt hoa thường) để tô sáng, không dùng regex nên ký tự đặc biệt trong từ khóa vẫn an toàn
export function splitByKeyword(text: string, keyword: string): { text: string; isMatch: boolean }[] {
  if (!keyword) return [{ text, isMatch: false }]
  const lowerText = text.toLowerCase()
  const lowerKeyword = keyword.toLowerCase()
  const parts: { text: string; isMatch: boolean }[] = []
  let cursor = 0
  let index = lowerText.indexOf(lowerKeyword)
  while (index !== -1) {
    if (index > cursor) parts.push({ text: text.slice(cursor, index), isMatch: false })
    parts.push({ text: text.slice(index, index + keyword.length), isMatch: true })
    cursor = index + keyword.length
    index = lowerText.indexOf(lowerKeyword, cursor)
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor), isMatch: false })
  return parts
}
