export default function Button({ children, variant = 'primary', href, onClick, className = '' }) {
  const base = 'inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all'
  const variants = {
    primary: 'bg-[var(--color-accent)] text-white hover:opacity-90',
    outline: 'border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)]',
    ghost: 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
  }

  if (href) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}
