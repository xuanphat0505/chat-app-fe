import { createContext } from 'react'
import type { LoginResult, RegisterPayload } from '@/types/auth'
import type { User } from '@/types/user'

export interface AuthContextValue {
  user: User | null
  isInitializing: boolean
  login: (email: string, password: string) => Promise<LoginResult>
  verifyOtp: (email: string, otp: string) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
