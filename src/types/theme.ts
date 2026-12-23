import type { THEMES } from '@/constants/app'

// Theme giao diện: light hoặc dark
export type Theme = (typeof THEMES)[number]
