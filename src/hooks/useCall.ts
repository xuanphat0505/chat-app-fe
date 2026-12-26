import { useContext } from 'react'
import { CallContext } from '@/providers/callContext'

// Lấy cuộc gọi hiện tại và các thao tác gọi, phải dùng bên trong CallProvider
export function useCall() {
  const context = useContext(CallContext)
  if (!context) throw new Error('useCall phải được dùng bên trong CallProvider')
  return context
}
