// Giá trị thấp nhất của một cột sóng âm để đoạn im lặng vẫn thấy được một vạch nhỏ
const MIN_BAR_PERCENT = 8

// Đổi mức âm lượng thô (căn bậc hai trung bình bình phương, 0 đến 1) sang phần trăm chiều cao khi hiện sóng lúc đang ghi
export function levelToPercent(level: number): number {
  return Math.min(100, Math.max(MIN_BAR_PERCENT, Math.round(level * 350)))
}

// Gộp các mẫu âm lượng thành đúng số cột cần lưu: mỗi cột lấy mẫu lớn nhất trong đoạn, rồi chuẩn hóa để cột cao nhất đạt 100
export function buildWaveform(levels: number[], bars: number): number[] {
  if (levels.length === 0) return []
  const size = levels.length / bars
  const peaks = Array.from({ length: bars }, (_, index) => {
    const start = Math.floor(index * size)
    const end = Math.max(Math.floor((index + 1) * size), start + 1)
    return Math.max(...levels.slice(start, end))
  })
  const highest = Math.max(...peaks, 0.0001)
  return peaks.map((peak) => Math.max(MIN_BAR_PERCENT, Math.round((peak / highest) * 100)))
}

// Sóng âm mặc định cho tin thoại cũ chưa có dữ liệu, các cột cao thấp xen kẽ cố định
export const FALLBACK_WAVEFORM: number[] = Array.from({ length: 40 }, (_, index) => 30 + Math.round(Math.abs(Math.sin(index * 1.3)) * 50))
