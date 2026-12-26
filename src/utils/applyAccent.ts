import type { AccentOption } from '@/constants/appearanceOptions'
import type { Theme } from '@/types/theme'

// Ghi các biến màu chủ đạo lên thẻ html để mọi utility của Tailwind đổi theo, ghi đè giá trị mặc định trong index.css
export function applyAccent(accent: AccentOption, theme: Theme) {
  const style = document.documentElement.style
  style.setProperty('--primary', accent.primary)
  style.setProperty('--primary-hover', accent.hover)
  style.setProperty('--primary-active', accent.active)
  style.setProperty('--primary-subtle', theme === 'dark' ? accent.subtleDark : accent.subtleLight)
  style.setProperty('--bubble-out', `color-mix(in srgb, ${accent.primary} 23%, transparent)`)
}
