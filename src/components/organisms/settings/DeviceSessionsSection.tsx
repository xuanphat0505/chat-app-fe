import { Spin } from 'antd'
import { Monitor, Smartphone } from 'lucide-react'
import { Button } from '@/components/atoms'
import { SectionHeader } from '@/components/molecules'
import { useLogoutOthersMutation, useRevokeSessionMutation } from '@/queries/useSessionMutations'
import { useSessionsQuery } from '@/queries/useSessionsQuery'
import type { LoginSession } from '@/types/session'
import {
  describeDevice,
  describeLocation,
  describeSessionActivity,
  isLoopbackIp,
  isMobileDevice,
} from '@/utils/formatters'
import { cn } from '@/utils/cn'
import { getErrorMessage } from '@/utils/getErrorMessage'

// Một thiết bị: biểu tượng máy tính hoặc điện thoại, tên trình duyệt và hệ điều hành, hoạt động gần nhất; thiết bị đang dùng không có nút đăng xuất
function SessionRow({ session }: { session: LoginSession }) {
  const revoke = useRevokeSessionMutation()
  const Icon = isMobileDevice(session.userAgent) ? Smartphone : Monitor
  const activity = describeSessionActivity(session.lastUsedAt, session.isCurrent)
  const isActive = session.isCurrent || activity === 'Đang hoạt động'
  const place = describeLocation(session.city, session.countryCode) || (isLoopbackIp(session.ipAddress) ? '' : session.ipAddress)

  return (
    <div className="flex items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-field text-emphasis">
        <Icon className="size-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-emphasis">{describeDevice(session.userAgent)}</p>
        <p className="flex items-center gap-1.5 text-xs text-text">
          <span className={cn('size-2 shrink-0 rounded-full', isActive ? 'bg-success' : 'bg-offline')} />
          {activity}
        </p>
        {place && <p className="break-words text-xs text-text">{place}</p>}
      </div>
      {!session.isCurrent && (
        <Button size="sm" variant="outline" loading={revoke.isPending} onClick={() => revoke.mutate(session.id)}>
          Đăng xuất
        </Button>
      )}
    </div>
  )
}

// Mục thiết bị đang đăng nhập trong phần bảo mật: liệt kê các phiên, đăng xuất từng thiết bị hoặc tất cả thiết bị khác
export function DeviceSessionsSection() {
  const sessions = useSessionsQuery()
  const logoutOthers = useLogoutOthersMutation()
  const hasOthers = (sessions.data ?? []).some((session) => !session.isCurrent)

  // Chọn nội dung theo trạng thái tải và lỗi
  const renderBody = () => {
    if (sessions.isPending) return <Spin className="block" />
    if (sessions.error) return <p className="text-sm text-danger">{getErrorMessage(sessions.error)}</p>
    return (
      <>
        {sessions.data.map((session) => (
          <SessionRow key={session.id} session={session} />
        ))}
        {hasOthers && (
          <Button variant="outline" className="self-start" loading={logoutOthers.isPending} onClick={() => logoutOthers.mutate()}>
            Đăng xuất các thiết bị khác
          </Button>
        )}
      </>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <SectionHeader title="Thiết bị đang đăng nhập" />
      {renderBody()}
    </div>
  )
}
