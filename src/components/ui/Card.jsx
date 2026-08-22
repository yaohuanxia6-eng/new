export default function Card({ children, className = '' }) {
  return (
    <div className={`rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 ${className}`}>
      {children}
    </div>
  )
}
