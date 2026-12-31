import { Lock, Palette, ShieldCheck } from 'lucide-react'
import { AccordionItem } from '@/components/molecules'
import { AppearanceSection } from './AppearanceSection'
import { DeviceSessionsSection } from './DeviceSessionsSection'
import { PasswordSection } from './PasswordSection'
import { PrivacySection } from './PrivacySection'
import { SecurityOptionsSection } from './SecurityOptionsSection'

// Panel cài đặt ở cột giữa: các mục thu gọn, bấm tiêu đề để mở nội dung; scrollbar-gutter giữ chỗ cho thanh cuộn ở hai bên nên nội dung không bị co lại hay giật khi thanh cuộn xuất hiện lúc mở mục dài
export function SettingsPanel() {
  return (
    <div className="flex h-full flex-col overflow-y-auto [scrollbar-gutter:stable_both-edges]">
      <AccordionItem icon={<Palette />} title="Giao diện">
        <AppearanceSection />
      </AccordionItem>
      <AccordionItem icon={<Lock />} title="Quyền riêng tư">
        <PrivacySection />
      </AccordionItem>
      <AccordionItem icon={<ShieldCheck />} title="Bảo mật">
        <div className="flex flex-col gap-6 [&>*+*]:border-t [&>*+*]:border-line [&>*+*]:pt-6">
          <SecurityOptionsSection />
          <PasswordSection />
          <DeviceSessionsSection />
        </div>
      </AccordionItem>
    </div>
  )
}
