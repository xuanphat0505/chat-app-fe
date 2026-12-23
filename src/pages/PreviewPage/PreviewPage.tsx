import { MapPin, MessageSquare, Moon, Phone, Search, Sun } from 'lucide-react'
import type { ReactNode } from 'react'
import { Avatar, Badge, Button, Checkbox, Divider, IconButton, Input, Logo, StatusDot, Tooltip } from '@/components/atoms'
import {
  AttachmentCard,
  AvatarWithStatus,
  CallItem,
  ContactItem,
  ConversationItem,
  FormField,
  ImageGrid,
  InfoRow,
  MessageBubble,
  NavIconButton,
  PasswordInput,
  PinnedBar,
  SearchInput,
  SectionHeader,
} from '@/components/molecules'
import { useTheme } from '@/hooks/useTheme'
import { MOCK_USERS } from '@/mocks/users'

interface SectionProps {
  title: string
  children: ReactNode
}

// Khối nhóm các ví dụ của một component trên trang xem trước
function Section({ title, children }: SectionProps) {
  return (
    <section className="rounded-md bg-surface p-5 shadow-card">
      <h2 className="mb-4 text-sm font-semibold uppercase text-emphasis">{title}</h2>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </section>
  )
}

// Trang tạm để xem tất cả atoms ở light và dark, sẽ bỏ khi có màn hình thật
export function PreviewPage() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 p-6">
      <header className="flex items-center justify-between">
        <Logo showName />
        <IconButton
          label="Đổi theme"
          icon={theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
          onClick={toggleTheme}
        />
      </header>

      <Section title="Button">
        <Button>Primary</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button disabled>Disabled</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </Section>

      <Section title="IconButton">
        <IconButton label="Tìm kiếm" icon={<Search className="size-5" />} />
        <IconButton label="Gọi" variant="soft" icon={<Phone className="size-5" />} />
        <IconButton label="Gọi" variant="primary" icon={<Phone className="size-5" />} />
      </Section>

      <Section title="Avatar và StatusDot">
        {MOCK_USERS.map((user) => (
          <span key={user.id} className="inline-flex items-center gap-2">
            <Avatar name={user.name} size="md" />
            <StatusDot status={user.status} />
          </span>
        ))}
        <Avatar name="Adam Zampa" size="xs" />
        <Avatar name="Adam Zampa" size="lg" />
      </Section>

      <Section title="Badge">
        <Badge variant="primary">3</Badge>
        <Badge variant="danger">12</Badge>
        <Badge>85</Badge>
      </Section>

      <Section title="Input, Checkbox, Divider">
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Input placeholder="Nhập nội dung..." />
          <Input placeholder="Giá trị không hợp lệ" invalid />
          <Checkbox label="Remember me" />
          <Divider label="Sign in with" />
        </div>
      </Section>

      <Section title="Tooltip">
        <Tooltip text="Chat" side="top">
          <IconButton label="Chat" icon={<Phone className="size-5" />} />
        </Tooltip>
      </Section>
      <Section title="Molecules: nhóm danh sách">
        <div className="w-72 rounded-md bg-panel py-4">
          <div className="px-6 pb-3">
            <SearchInput placeholder="Tìm kiếm..." />
          </div>
          <div className="px-6 py-2">
            <SectionHeader title="Tin nhắn trực tiếp" onAdd={() => {}} />
          </div>
          <ConversationItem name="Marguerite Campbell" status="online" unreadCount={3} active />
          <ConversationItem name="Katrina Winters" status="offline" />
          <ConversationItem name="Dean Vargas" status="away" unreadCount={5} />
          <div className="px-6">
            <ContactItem name="Alvarez Luna" />
          </div>
          <CallItem name="Burgess Burt" direction="incoming" kind="video" dateText="5 May, 2016" durationText="5:37" />
          <CallItem name="Bryant Shaffer" direction="missed" kind="voice" dateText="17 May, 2014" durationText="5:24" />
        </div>
        <div className="flex gap-4 rounded-md bg-sidebar p-2">
          <NavIconButton icon={<MessageSquare className="size-5" />} label="Chats" active />
          <NavIconButton icon={<Phone className="size-5" />} label="Calls" />
        </div>
        <AvatarWithStatus name="Dean Vargas" status="online" size="md" />
      </Section>

      <Section title="Molecules: tin nhắn">
        <div className="flex w-full max-w-xl flex-col gap-5 rounded-md bg-body p-4">
          <PinnedBar count={10} onAdd={() => {}} onClose={() => {}} />
          <MessageBubble direction="in" senderName="Marguerite Campbell" time="09:40am">
            Yeah everything is fine. Our next meeting tomorrow at 10.00 AM
          </MessageBubble>
          <MessageBubble direction="out" senderName="You" time="09:40am" seen>
            Wow that's great
          </MessageBubble>
          <MessageBubble direction="in" senderName="Marguerite Campbell" time="09:40am" plain>
            <ImageGrid images={[{ src: 'https://picsum.photos/id/1/148/99', alt: 'Ảnh 1' }, { src: 'https://picsum.photos/id/2/148/99', alt: 'Ảnh 2' }]} />
          </MessageBubble>
          <MessageBubble direction="out" senderName="You" time="09:40am" seen>
            <AttachmentCard fileName="design-phase-1-approved.pdf" fileSize="12.5 MB" />
          </MessageBubble>
        </div>
      </Section>

      <Section title="Molecules: biểu mẫu và thông tin">
        <div className="flex w-full max-w-sm flex-col gap-4">
          <FormField label="Mật khẩu" htmlFor="pw" action={<a className="text-secondary" href="#">Quên mật khẩu?</a>}>
            <PasswordInput id="pw" placeholder="Nhập mật khẩu" />
          </FormField>
          <FormField label="Email" htmlFor="email" error="Email không hợp lệ">
            <Input id="email" invalid defaultValue="abc" />
          </FormField>
          <InfoRow icon={<MapPin className="size-4" />} text="California, USA" />
        </div>
      </Section>
    </div>
  )
}