// Dòng báo người đối diện đang soạn tin
export function TypingIndicator({ name }: { name: string }) {
  return (
    <p className="animate-pulse px-6 pb-2 text-xs text-text" aria-live="polite">
      {name} đang soạn tin...
    </p>
  )
}
