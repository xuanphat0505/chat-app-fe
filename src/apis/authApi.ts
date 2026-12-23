import type {
  CheckOtpPayload,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  ChangePasswordPayload,
  ResetPasswordPayload,
} from "@/types/auth";
import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";

// Các hàm gọi API xác thực, trả về dữ liệu thô của server
export const authApi = {
  // Đăng ký tài khoản
  async register(payload: RegisterPayload) {
    const { data } = await apiClient.post<{
      success: boolean;
      message: string;
    }>(ENDPOINTS.auth.register, payload);
    return data;
  },

  // Đăng nhậ
  async login(payload: LoginPayload) {
    const { data } = await apiClient.post<LoginResponse>(
      ENDPOINTS.auth.login,
      payload,
    );
    return data;
  },

  // Xác thực mã OTP để hoàn tất đăng nhập
  async checkOtp(payload: CheckOtpPayload) {
    const { data } = await apiClient.post<LoginResponse>(
      ENDPOINTS.auth.checkOtp,
      payload,
    );
    return data;
  },

  // Gửi lại mã OTP tới email
  async resendOtp(email: string) {
    const { data } = await apiClient.post<{
      success: boolean;
      message: string;
    }>(ENDPOINTS.auth.resendOtp, { email });
    return data;
  },

  // Gửi mã OTP đặt lại mật khẩu tới email, server luôn trả cùng một thông báo
  async forgotPassword(email: string) {
    const { data } = await apiClient.post<{
      success: boolean;
      message: string;
    }>(ENDPOINTS.auth.forgotPassword, { email });
    return data;
  },

  // Đặt mật khẩu mới bằng mã OTP
  async resetPassword(payload: ResetPasswordPayload) {
    const { data } = await apiClient.post<{
      success: boolean;
      message: string;
    }>(ENDPOINTS.auth.resetPassword, payload);
    return data;
  },

  // Đổi mật khẩu khi đang đăng nhập
  async changePassword(payload: ChangePasswordPayload) {
    const { data } = await apiClient.post<{
      success: boolean;
      message: string;
    }>(ENDPOINTS.auth.changePassword, payload);
    return data;
  },

  // Đăng xuất
  async logout() {
    await apiClient.post(ENDPOINTS.auth.logout);
  },
};
