export default function Section({ id, className = '', children }) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-5xl px-6 py-20 ${className}`}
    >
      {children}
    </section>
  )
}
