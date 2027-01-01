import { createContext } from 'react'
import type { ApiUser, LoginResult, RegisterPayload } from '@/types/auth'
import type { User, UserStatus } from '@/types/user'

export interface AuthContextValue {
  user: User | null
  isInitializing: boolean
  login: (email: string, password: string) => Promise<LoginResult>
  loginWithGoogle: (idToken: string) => Promise<LoginResult>
  verifyOtp: (challengeToken: string, otp: string) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => Promise<void>
  expireSession: () => void
  updateUser: (apiUser: ApiUser) => void
  changeStatus: (status: UserStatus) => Promise<void>
  syncStatus: (status: UserStatus) => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
