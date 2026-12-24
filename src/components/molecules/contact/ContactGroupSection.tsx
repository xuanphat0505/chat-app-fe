import type { ReactNode } from 'react'

interface ContactGroupSectionProps {
  letter: string
  children: ReactNode
}

// Một nhóm liên hệ có chữ cái đầu kèm đường kẻ ngăn phía dưới
export function ContactGroupSection({ letter, children }: ContactGroupSectionProps) {
  return (
    <section className="px-6 pb-4">
      <h3 className="border-b border-line pb-2 text-sm font-semibold text-primary">{letter}</h3>
      {children}
    </section>
  )
}
