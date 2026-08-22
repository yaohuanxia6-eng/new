import Strands from '../components/Strands'

export default function Home() {
  return (
    <>
      {/* Strands layer — transparent WebGL, sits between shader and content */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -5, pointerEvents: 'none' }}>
        <Strands
          colors={['#F4C9B3', '#EEC5D0', '#C9C3E8']}
          count={5}
          speed={0.3}
          amplitude={0.7}
          waviness={0.9}
          thickness={0.5}
          glow={1.8}
          taper={3}
          spread={1.2}
          intensity={0.45}
          saturation={1.5}
          opacity={0.65}
          scale={1.4}
          glass={false}
          refraction={1}
          dispersion={1}
          glassSize={1}
          hueShift={0}
        />
      </div>

    <main className="flex-grow flex flex-col items-center justify-center relative z-10 px-margin-mobile md:px-gutter mt-20 min-h-[calc(100vh-80px)]">
      <div className="max-w-[800px] w-full flex flex-col items-center text-center -mt-12">

        {/* Headlines */}
        <div className="mb-10 flex flex-col items-center space-y-4">
          <span className="font-body-lg text-body-lg text-on-surface-variant/80 tracking-wide">
            Hi, I'm Aria V.
          </span>
          <h1 className="font-display text-headline-lg-mobile md:text-display text-primary leading-tight max-w-[600px]">
            Product thinker.<br />Builder.<br />Curious mind.
          </h1>
        </div>

        {/* Glassmorphism Chat Interface */}
        <div className="glass-panel rounded-2xl w-full max-w-[600px] p-6 mb-10 text-left flex flex-col gap-4">
          {/* Assistant Message */}
          <div className="flex items-start gap-4 mb-2">
            <div className="w-10 h-10 rounded-full flex-shrink-0 bg-gradient-to-tr from-[#F4C9B3] to-[#EEC5D0] shadow-sm flex items-center justify-center border border-white/50">
              <span className="font-display text-body-md text-tertiary-container font-medium">A</span>
            </div>
            <div className="flex-grow pt-1">
              <div className="bg-surface-container-lowest/40 rounded-xl rounded-tl-sm p-4 text-on-surface font-body-md leading-relaxed border border-white/20">
                <p>Hello. I design digital systems that feel human. How can I help you explore my work today?</p>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="bg-surface-container-lowest/60 rounded-xl border border-white/40 p-2 flex flex-col shadow-inner transition-colors focus-within:bg-white/80">
            <input
              className="w-full bg-transparent border-none text-on-surface font-body-md italic placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-0 px-3 py-3"
              placeholder="Ask me anything about myself..."
              type="text"
            />
            <div className="flex items-center justify-between px-2 pt-2 pb-1 mt-1 border-t border-surface-dim/30">
              <div className="flex items-center space-x-1 text-on-surface-variant/60">
                {[
                  { icon: 'lightbulb', label: 'Thinking' },
                  { icon: 'attach_file', label: 'Attach File' },
                  { icon: 'image', label: 'Image' },
                  { icon: 'link', label: 'Link' },
                  { icon: 'mic', label: 'Microphone' },
                ].map(({ icon, label }) => (
                  <button key={icon} aria-label={label} className="p-2 rounded-full icon-btn-hover">
                    <span className="material-symbols-outlined text-[20px]">{icon}</span>
                  </button>
                ))}
              </div>
              <button className="bg-secondary/10 hover:bg-secondary/20 text-secondary border border-secondary/20 px-4 py-2 rounded-full flex items-center justify-center transition-all duration-300 group shadow-sm">
                <span className="font-label-caps text-label-caps mr-2 font-medium">Send</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">send</span>
              </button>
            </div>
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          <a
            href="/projects"
            className="ghost-link font-label-caps text-label-caps text-primary tracking-widest py-2 group"
          >
            VIEW PROJECTS
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </a>
          <a
            href="/contact"
            className="ghost-link font-label-caps text-label-caps text-on-surface-variant tracking-widest py-2 group hover:text-primary transition-colors"
          >
            DOWNLOAD CV
            <span className="material-symbols-outlined text-[16px] group-hover:-translate-y-1 transition-transform">download</span>
          </a>
        </div>

      </div>
    </main>
    </>
  )
}
