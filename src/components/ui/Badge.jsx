export default function Badge({ children }) {
  return (
    <span className="inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs text-[var(--color-text-secondary)]">
      {children}
    </span>
  )
}
