import type { LoginSession } from "@/types/session";
import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";

// Các hàm gọi API quản lý thiết bị đang đăng nhập
export const sessionApi = {
  // Lấy danh sách thiết bị đang đăng nhập của mình, dùng gần nhất trước
  async list() {
    const { data } = await apiClient.get<{ success: boolean; data: LoginSession[] }>(ENDPOINTS.session.list);
    return data.data;
  },

  // Đăng xuất một thiết bị theo id phiên
  async revoke(sessionId: string) {
    await apiClient.delete(ENDPOINTS.session.remove(sessionId));
  },

  // Đăng xuất mọi thiết bị khác, giữ lại thiết bị đang dùng
  async logoutOthers() {
    const { data } = await apiClient.post<{ success: boolean; count: number }>(ENDPOINTS.session.logoutAll, { keepCurrent: true });
    return data.count;
  },
};
