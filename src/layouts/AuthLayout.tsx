import { Outlet } from 'react-router-dom'
import authImage from '@/assets/auth-image.png'
import { Logo } from '@/components/atoms'

// Khung chung cho các trang xác thực: cột trái hẹp chứa logo, thẻ nội dung chiếm phần còn lại, hình minh họa nằm đè lên mép thẻ
export function AuthLayout() {
  return (
    <div className="relative flex min-h-screen overflow-hidden bg-primary p-6">
      <section className="hidden w-[26%] shrink-0 px-5 pt-5 text-white lg:block">
        <Logo showName className="text-white" />
        <p className="mt-3 text-sm text-white/60">Trò chuyện nhanh, gọn và theo thời gian thực.</p>
      </section>
      <main className="flex flex-1 flex-col rounded-2xl bg-surface p-6">
        <Outlet />
      </main>
      <img
        src={authImage}
        alt=""
        className="pointer-events-none absolute bottom-0 left-0 z-10 hidden w-[41vw] max-w-[780px] lg:block"
      />
    </div>
  )
}
