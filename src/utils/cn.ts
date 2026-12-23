type ClassValue = string | false | null | undefined

// Ghép các class lại với nhau và bỏ qua giá trị rỗng hoặc false
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ')
}
