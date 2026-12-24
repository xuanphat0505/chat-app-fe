import { message, Spin } from 'antd';
import { Mail, MapPin, User as UserIcon } from 'lucide-react';
import { Fragment, useState, type ReactNode } from 'react';
import { Divider } from '@/components/atoms';
import { InfoRow, ProfileCover, SectionHeader } from '@/components/molecules';
import { useAuth } from '@/hooks/useAuth';
import { useMyProfile } from '@/hooks/useMyProfile';
import type { ApiUser } from '@/types/auth';
import type { UserStatus } from '@/types/user';
import { getErrorMessage } from '@/utils/getErrorMessage';
import { EditProfileModal } from './EditProfileModal';
import { MyCodeSection } from './MyCodeSection';

const EMPTY_TEXT = 'Chưa cập nhật';

interface ProfileSectionProps {
  title: string;
  children: ReactNode;
}

// Một nhóm thông tin gồm tiêu đề và nội dung, tiêu đề luôn hiển thị kể cả khi nội dung trống
function ProfileSection({ title, children }: ProfileSectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <SectionHeader title={title} />
      {children}
    </section>
  );
}

// Panel hồ sơ cá nhân ở cột giữa: phần bìa cố định, các nhóm thông tin cuộn bên dưới, slogan nằm trên cùng và các nhóm ngăn cách bằng divider
export function ProfilePanel() {
  const { profile, error, isLoading, applyApiUser } = useMyProfile();
  const { user, changeStatus, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  // Sau khi lưu hồ sơ, cập nhật cả panel lẫn người dùng đang đăng nhập để sidebar đổi theo
  const handleSaved = (apiUser: ApiUser) => {
    applyApiUser(apiUser);
    updateUser(apiUser);
  };

  // Đổi trạng thái, thất bại thì báo lỗi vì trạng thái cũ đã được hoàn lại
  const handleStatusChange = (status: UserStatus) => {
    changeStatus(status).catch((err) => message.error(getErrorMessage(err)));
  };

  if (isLoading) return <Spin className="mt-10 w-full" />;
  if (!profile) return <p className="p-6 text-sm text-danger">{error}</p>;

  const sections = [
    {
      title: 'Thông tin',
      content: (
        <>
          <InfoRow icon={<UserIcon className="size-4" />} text={profile.name} />
          <InfoRow icon={<Mail className="size-4" />} text={profile.email} />
          <InfoRow icon={<MapPin className="size-4" />} text={profile.location || EMPTY_TEXT} />
        </>
      ),
    },
    { title: 'Mã kết bạn', content: <MyCodeSection initialCode={profile.code} /> },
    { title: 'Ảnh và video', content: <p className="text-sm text-text">Chưa có ảnh hoặc video</p> },
    { title: 'Tệp đính kèm', content: <p className="text-sm text-text">Chưa có tệp đính kèm</p> },
  ];

  return (
    <div className="flex h-full flex-col">
      <ProfileCover name={profile.name} avatarUrl={profile.avatarUrl} status={user?.status ?? profile.status} onStatusChange={handleStatusChange} onEdit={() => setIsEditing(true)} />
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-6">
        <p className="mb-6 text-sm leading-relaxed text-text">{profile.slogan || EMPTY_TEXT}</p>
        {sections.map((section, index) => (
          <Fragment key={section.title}>
            {index > 0 && <Divider className="my-5" />}
            <ProfileSection title={section.title}>{section.content}</ProfileSection>
          </Fragment>
        ))}
      </div>
      {isEditing && <EditProfileModal profile={profile} onClose={() => setIsEditing(false)} onSaved={handleSaved} />}
    </div>
  );
}
