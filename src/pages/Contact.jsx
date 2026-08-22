const socialLinks = [
  { icon: 'mail', label: 'Email', href: 'mailto:your@email.com' },
  { icon: 'work', label: 'LinkedIn', href: '#' },
  { icon: 'code', label: 'GitHub', href: '#' },
  { icon: 'chat_bubble', label: 'Twitter/X', href: '#' },
]

export default function Contact() {
  return (
    <main className="flex-grow flex items-center justify-center pt-[120px] pb-[80px] px-margin-mobile md:px-gutter relative z-10">
      <div className="max-w-2xl w-full text-center flex flex-col items-center space-y-12">

        {/* Header */}
        <div className="space-y-6">
          <h1 className="font-display text-headline-lg-mobile md:text-display text-primary tracking-tight">
            Let's Talk
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mx-auto">
            Open to conversations about products, collaboration, and ideas.
          </p>
        </div>

        {/* Primary CTA — Resume */}
        <a
          href="#"
          className="glass-btn inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-full text-on-surface hover:text-primary hover:bg-white/60 transition-all duration-300 shadow-sm hover:shadow-[0px_20px_40px_rgba(0,0,0,0.08)] group"
        >
          <span className="material-symbols-outlined text-[20px] opacity-70 group-hover:opacity-100 transition-opacity">description</span>
          <span className="font-body-md text-body-md font-medium tracking-wide">Download Resume</span>
        </a>

        {/* Social Links */}
        <div className="flex items-center justify-center space-x-8 pt-8">
          {socialLinks.map(({ icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="text-on-surface-variant opacity-70 hover:opacity-100 hover:text-secondary transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-2 group"
            >
              <span className="material-symbols-outlined text-[28px]">{icon}</span>
              <span className="font-label-caps text-label-caps opacity-0 group-hover:opacity-100 transition-opacity">
                {label}
              </span>
            </a>
          ))}
        </div>

      </div>
    </main>
  )
}
