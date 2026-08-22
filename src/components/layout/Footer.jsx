export default function Footer() {
  return (
    <footer className="w-full bg-transparent border-t border-outline-variant/20 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto px-gutter py-12 gap-6 md:gap-0">
        <p className="font-label-caps text-label-caps text-on-surface-variant opacity-60">
          © {new Date().getFullYear()} Aria V. · Made with intention
        </p>
        <nav className="flex items-center gap-6">
          <a
            href="#"
            className="font-label-caps text-label-caps text-on-surface-variant opacity-60 hover:opacity-100 hover:text-primary transition-all duration-300 hover:-translate-y-0.5 inline-block"
          >
            Privacy
          </a>
          <a
            href="#"
            className="font-label-caps text-label-caps text-on-surface-variant opacity-60 hover:opacity-100 hover:text-primary transition-all duration-300 hover:-translate-y-0.5 inline-block"
          >
            Terms
          </a>
        </nav>
      </div>
    </footer>
  )
}
