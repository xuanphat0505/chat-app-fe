import type {
  CheckOtpPayload,
  GoogleLoginPayload,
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

  // Đăng nhập hoặc đăng ký bằng ID token của Google
  async googleLogin(payload: GoogleLoginPayload) {
    const { data } = await apiClient.post<LoginResponse>(
      ENDPOINTS.auth.googleLogin,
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

  // Gửi lại mã OTP tới email, server trả thêm token xác minh mới để làm mới thời hạn
  async resendOtp(challengeToken: string) {
    const { data } = await apiClient.post<{
      success: boolean;
      message: string;
      challengeToken: string;
    }>(ENDPOINTS.auth.resendOtp, { challengeToken });
    return data;
  },

  // Gửi mã OTP tới email để bắt đầu bật 2FA
  async enableTwoFactor() {
    await apiClient.post(ENDPOINTS.auth.enable2FA);
  },

  // Xác nhận mã OTP để hoàn tất bật 2FA
  async verifyTwoFactor(code: string) {
    await apiClient.post(ENDPOINTS.auth.verify2FA, { code });
  },

  // Tắt 2FA, phải nhập lại mật khẩu hiện tại
  async disableTwoFactor(password: string) {
    await apiClient.post(ENDPOINTS.auth.disable2FA, { password });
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
