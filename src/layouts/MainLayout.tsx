import type { ReactNode } from 'react'

interface MainLayoutProps {
  sidebar: ReactNode
  panel: ReactNode
  children: ReactNode
}

// Khung chính gồm thanh điều hướng 75px, panel 300px và vùng nội dung chiếm phần còn lại
export function MainLayout({ sidebar, panel, children }: MainLayoutProps) {
  return (
    <div className="flex h-full min-h-[570px]">
      <aside className="w-[75px] shrink-0">{sidebar}</aside>
      <section className="w-[300px] shrink-0 bg-panel shadow-card">{panel}</section>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  )
}
