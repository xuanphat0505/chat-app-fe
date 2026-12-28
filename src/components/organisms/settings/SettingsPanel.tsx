import { Lock, Palette, ShieldCheck } from 'lucide-react'
import { AccordionItem } from '@/components/molecules'
import { AppearanceSection } from './AppearanceSection'
import { ChangePasswordForm } from './ChangePasswordForm'
import { DeviceSessionsSection } from './DeviceSessionsSection'
import { PrivacySection } from './PrivacySection'

// Panel cài đặt ở cột giữa: các mục thu gọn, bấm tiêu đề để mở nội dung
export function SettingsPanel() {
  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <AccordionItem icon={<Palette />} title="Giao diện">
        <AppearanceSection />
      </AccordionItem>
      <AccordionItem icon={<Lock />} title="Quyền riêng tư">
        <PrivacySection />
      </AccordionItem>
      <AccordionItem icon={<ShieldCheck />} title="Bảo mật">
        <div className="flex flex-col gap-6">
          <ChangePasswordForm />
          <DeviceSessionsSection />
        </div>
      </AccordionItem>
    </div>
  )
}
