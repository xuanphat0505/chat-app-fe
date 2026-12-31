import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface MainLayoutProps {
  sidebar: ReactNode;
  panel: ReactNode;
  children: ReactNode;
  // Trên màn hình nhỏ chỉ hiện một trong hai: danh sách (sidebar và panel) hoặc khung chat
  isChatOpen?: boolean;
}

// Khung chính gồm thanh điều hướng 75px, panel 300px và vùng nội dung chiếm phần còn lại; màn hình nhỏ chuyển qua lại giữa danh sách và khung chat
export function MainLayout({ sidebar, panel, children, isChatOpen = false }: MainLayoutProps) {
  return (
    <div className="flex h-full min-h-[570px]">
      <aside className={cn('w-[75px] shrink-0', isChatOpen && 'max-md:hidden')}>{sidebar}</aside>
      <section
        className={cn(
          'min-w-0 flex-1 bg-panel shadow-card md:w-[300px] md:flex-none md:shrink-0',
          isChatOpen && 'max-md:hidden',
        )}
      >
        {panel}
      </section>
      <main className={cn('min-w-0 flex-1', !isChatOpen && 'max-md:hidden')}>{children}</main>
    </div>
  );
}
