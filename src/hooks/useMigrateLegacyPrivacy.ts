import { useEffect, useRef } from "react";
import { STORAGE_KEYS } from "@/constants/app";
import { useMeQuery } from "@/queries/useMeQuery";
import { useUpdatePrivacyMutation } from "@/queries/useUpdatePrivacyMutation";
import { PRIVACY_KEYS, type PrivacySettings } from "@/types/privacy";

// Lấy các tùy chọn đã lưu ở trình duyệt từ phiên bản cũ, bỏ giá trị không phải boolean và khóa lạ
function readLegacyPrivacy(): Partial<PrivacySettings> {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.privacy) ?? "{}",
    ) as Record<string, unknown>;
    return Object.fromEntries(
      PRIVACY_KEYS.filter((key) => typeof stored[key] === "boolean").map(
        (key) => [key, stored[key]],
      ),
    );
  } catch {
    return {};
  }
}

// Chuyển một lần các tùy chọn quyền riêng tư cũ lưu ở trình duyệt lên server: người đã tắt xác nhận đã đọc ở bản cũ không bị lộ lại khi server mặc định bật; xong thì xóa khóa cũ. Khóa cũ không ghi chủ tài khoản nên chỉ chuyển các giá trị đã tắt (nghiêng về riêng tư hơn) và không bao giờ bật lại thứ mà tài khoản đang đăng nhập đã tắt, để trên máy dùng chung tài khoản khác không bị đổi theo theo hướng lộ thông tin
export function useMigrateLegacyPrivacy() {
  const { data: me } = useMeQuery();
  const { mutate } = useUpdatePrivacyMutation();
  const hasRunRef = useRef(false);

  useEffect(() => {
    if (
      !me ||
      hasRunRef.current ||
      localStorage.getItem(STORAGE_KEYS.privacy) === null
    )
      return;
    hasRunRef.current = true;

    const legacy = readLegacyPrivacy();
    const patch = Object.fromEntries(
      Object.entries(legacy).filter(
        ([key, value]) =>
          value === false &&
          me.privacy?.[key as keyof PrivacySettings] !== false,
      ),
    );
    if (Object.keys(patch).length === 0) {
      localStorage.removeItem(STORAGE_KEYS.privacy);
      return;
    }
    mutate(patch, {
      onSuccess: () => localStorage.removeItem(STORAGE_KEYS.privacy),
    });
  }, [me, mutate]);
}
