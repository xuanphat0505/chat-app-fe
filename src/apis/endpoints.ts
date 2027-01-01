export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  "http://localhost:5000/api/v1";

// Địa chỉ máy chủ socket, mặc định cùng máy chủ với API
export const SOCKET_URL =
  (import.meta.env.VITE_SOCKET_URL as string | undefined) ??
  new URL(API_BASE_URL).origin;

// Đường dẫn các endpoint
export const ENDPOINTS = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    googleLogin: "/auth/social/google",
    checkOtp: "/auth/check-otp",
    resendOtp: "/auth/resend-otp",
    refreshToken: "/auth/refreshToken",
    logout: "/auth/logout",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    changePassword: "/auth/changePassword",
    enable2FA: "/auth/enable2FA",
    verify2FA: "/auth/verify2FA",
    disable2FA: "/auth/disable2FA",
  },
  session: {
    list: "/auth/sessions",
    remove: (sessionId: string) => `/auth/sessions/${sessionId}`,
    logoutAll: "/auth/logout-all",
  },
  notification: {
    list: "/notifications",
    readAll: "/notifications/read",
  },
  contact: {
    list: "/contacts",
    add: "/contacts/add",
    response: "/contacts/response",
    remove: (contactId: string) => `/contacts/delete/${contactId}`,
  },
  message: {
    recent: "/messages/recent",
    history: (peerId: string) => `/messages/${peerId}`,
    send: (peerId: string) => `/messages/send/${peerId}`,
    read: (peerId: string) => `/messages/read/${peerId}`,
    search: (peerId: string) => `/messages/search/${peerId}`,
    react: (messageId: string) => `/messages/react/${messageId}`,
    pin: (messageId: string) => `/messages/pinned/${messageId}`,
    revokeBoth: (messageId: string) => `/messages/revoke/both/${messageId}`,
    hideForSelf: (messageId: string) => `/messages/revoke/single/${messageId}`,
  },
  call: {
    token: "/calls/token",
    history: "/calls/history",
  },
  user: {
    me: "/user/me",
    changeStatus: "/user/change",
    privacy: "/user/privacy",
    deviceVerification: "/user/toggle-device-verification",
    loginAlert: "/user/toggle-login-alert",
    updateInfo: "/user/update/info",
    updateAvatar: "/user/update/avatar",
    regenerateCode: "/user/code/regenerate",
    search: "/user/search-users",
    receiver: (userId: string) => `/user/receiver/${userId}`,
    block: (userId: string) => `/user/block/${userId}`,
  },
} as const;
