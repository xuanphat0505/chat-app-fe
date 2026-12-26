import { SectionHeader, SwatchButton } from '@/components/molecules';
import { ACCENT_OPTIONS, CHAT_BACKGROUND_OPTIONS } from '@/constants/appearanceOptions';
import { useTheme } from '@/hooks/useTheme';

// Nội dung mục giao diện: chế độ tối, màu chủ đạo và hình nền khung chat
export function AppearanceSection() {
  const { accent, setAccent, chatBackground, setChatBackground } = useTheme();

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <SectionHeader title="Chọn màu chủ đạo" />
        <div className="flex flex-wrap gap-3">
          {ACCENT_OPTIONS.map((option) => (
            <SwatchButton
              key={option.id}
              label={option.label}
              selected={option.id === accent}
              onClick={() => setAccent(option.id)}
              style={{ backgroundColor: option.primary }}
              checkClassName="text-white"
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <SectionHeader title="Chọn hình nền chat" />
        <div className="flex flex-wrap gap-3">
          {CHAT_BACKGROUND_OPTIONS.map((option) => (
            <SwatchButton
              key={option.id}
              label={option.label}
              selected={option.id === chatBackground}
              onClick={() => setChatBackground(option.id)}
              style={{ ...option.style, backgroundSize: option.style.backgroundSize ? '80px' : undefined }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
