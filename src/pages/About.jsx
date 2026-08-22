import { experience } from '../data/experience'

const capabilities = ['Product', 'Engineering', 'Design', 'Data']

const capPositions = [
  'absolute top-[20%] left-[10%]',
  'absolute top-[45%] right-[5%]',
  'absolute bottom-[25%] left-[25%]',
  'absolute top-[35%] left-[55%]',
]

export default function About() {
  return (
    <main className="pt-[160px] pb-section-padding max-w-container-max mx-auto px-margin-mobile md:px-gutter relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">

        {/* Left: Bio + Capability Model */}
        <div className="md:col-span-5 flex flex-col justify-start">
          <h1 className="font-display text-headline-lg-mobile md:text-display text-primary mb-8 tracking-tight">
            Quietly shaping<br />digital spaces.
          </h1>
          <div className="font-body-lg text-body-lg text-on-surface-variant space-y-6">
            <p>
              With a foundation in architectural theory and a decade of practice in
              human-computer interaction, I approach design not as decoration, but as
              structural empathy. My work centers on creating systems that feel
              intuitively calm, yet functionally robust.
            </p>
            <p>
              I believe the most profound technology is invisible. It operates quietly
              in the background, surfacing only when needed, guided by principles of
              warmth, clarity, and uncompromising precision.
            </p>
          </div>

          {/* Capability Model */}
          <div className="mt-20 relative w-full aspect-square max-w-[400px] mx-auto flex items-center justify-center">
            {/* Blobs */}
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-70">
              <div className="absolute w-[200px] h-[200px] bg-secondary-container blur-[40px] rounded-full animate-float-slow opacity-40 translate-x-12 translate-y-8" />
              <div className="absolute w-[180px] h-[180px] bg-surface-container-high blur-[30px] rounded-full animate-float-slow-delayed opacity-60 -translate-x-10 -translate-y-12" />
              <div className="absolute w-[150px] h-[150px] bg-tertiary-fixed blur-[35px] rounded-full animate-float-slow opacity-50 translate-x-2 -translate-y-4" />
            </div>
            {/* Pills */}
            <div className="relative z-10 w-full h-full">
              {capabilities.map((cap, i) => (
                <div
                  key={cap}
                  className={`${capPositions[i]} px-6 py-3 rounded-full bg-white/55 backdrop-blur-[20px] border border-white/60 font-label-caps text-label-caps text-primary shadow-[0px_10px_20px_rgba(0,0,0,0.03)] hover:scale-105 hover:bg-white/70 transition-all duration-300 cursor-default`}
                >
                  {cap}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Experience Timeline */}
        <div className="md:col-span-6 md:col-start-7 mt-16 md:mt-0 pt-4">
          <h2 className="font-label-caps text-label-caps text-outline mb-12 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-outline-variant" />
            Experience
          </h2>

          <div className="relative pl-6 md:pl-10 border-l border-outline-variant/40 space-y-16">
            {experience.map((item, i) => (
              <div key={i} className="relative group">
                <div className="absolute -left-[31px] md:-left-[45px] top-6 w-[12px] h-[12px] rounded-full bg-background border-2 border-secondary z-10 group-hover:bg-secondary transition-colors duration-300" />
                <div className="bg-white/40 backdrop-blur-[10px] border border-white/40 p-8 rounded-xl group-hover:bg-white/60 group-hover:border-white/60 group-hover:shadow-[0px_20px_40px_rgba(0,0,0,0.04)] transition-all duration-500 group-hover:-translate-y-1">
                  <span className="font-body-md text-body-md text-outline block mb-2">{item.period}</span>
                  <h3 className="font-headline-md text-headline-md text-primary mb-1">{item.role}</h3>
                  <h4 className="font-label-caps text-label-caps text-secondary mb-6">{item.company}</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  )
}
