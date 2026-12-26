import { createContext } from 'react'
import type { CallPeer, CallSession } from '@/types/call'

export interface CallContextValue {
  session: CallSession | null
  startCall: (peer: CallPeer, isVideo: boolean) => void
  acceptCall: () => void
  rejectCall: () => void
  endCall: () => void
}

export const CallContext = createContext<CallContextValue | null>(null)
