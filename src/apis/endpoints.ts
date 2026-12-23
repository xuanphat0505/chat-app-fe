export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  "http://localhost:5000/api/v1";

// Đường dẫn các endpoint
export const ENDPOINTS = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    checkOtp: "/auth/check-otp",
    resendOtp: "/auth/resend-otp",
    refreshToken: "/auth/refreshToken",
    logout: "/auth/logout",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    changePassword: "/auth/changePassword",
  },
  user: {
    me: "/user/me",
    changeStatus: "/user/change",
    updateInfo: "/user/update/info",
    updateAvatar: "/user/update/avatar",
  },
} as const;
