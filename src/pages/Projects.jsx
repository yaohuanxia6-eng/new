import { projects } from '../data/projects'

const shelfFolders = [
  { gradient: 'from-surface-container-high to-secondary-container', textColor: 'text-on-secondary-container', rotate: '-rotate-[3deg]', title: projects[0] },
  { gradient: 'from-surface-variant to-tertiary-fixed', textColor: 'text-on-tertiary-fixed', rotate: 'rotate-[2deg]', title: projects[1] },
  { gradient: 'from-inverse-on-surface to-secondary-fixed', textColor: 'text-on-secondary-fixed', rotate: '-rotate-[1deg]', title: projects[2] },
  { gradient: 'from-surface-container to-tertiary-fixed-dim', textColor: 'text-on-tertiary-fixed-variant', rotate: 'rotate-[4deg]', title: projects[3] },
]

const explorations = [
  {
    title: 'Vela Protocol',
    tags: ['UX Design', 'Strategy'],
    bgGradient: 'from-surface-container-high to-surface-container',
    placeholder: (
      <>
        <div className="w-24 h-24 rounded-full border border-outline-variant absolute -translate-x-4 opacity-50" />
        <div className="w-24 h-24 rounded-full border border-outline-variant absolute translate-x-4 opacity-50" />
      </>
    ),
  },
  {
    title: 'Oasis Identity',
    tags: ['Branding', 'Motion'],
    bgGradient: 'from-inverse-on-surface to-surface-variant',
    placeholder: (
      <>
        <div className="w-16 h-32 border border-outline-variant absolute rotate-45 opacity-40" />
        <div className="w-16 h-32 border border-outline-variant absolute -rotate-45 opacity-40" />
      </>
    ),
  },
  {
    title: 'Horizon App',
    tags: ['Prototyping', 'Systems'],
    bgGradient: 'from-surface-container-low to-surface-container-highest',
    placeholder: (
      <>
        <div className="w-20 h-20 border border-outline-variant absolute opacity-30" />
        <div className="w-12 h-12 border border-outline-variant absolute translate-x-6 translate-y-6 opacity-30" />
      </>
    ),
  },
]

export default function Projects() {
  return (
    <main className="flex-grow pt-[80px] relative z-10">

      {/* Section 1: The Shelf */}
      <section className="max-w-container-max mx-auto px-gutter py-section-padding flex flex-col items-center">
        <header className="text-center mb-16 max-w-2xl">
          <h1 className="font-headline-lg text-headline-lg text-primary mb-6">Selected Archives</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            A curated exhibition of major initiatives, exploring the intersection of
            digital spatiality and human-centered interaction.
          </p>
        </header>

        {/* Shelf Container */}
        <div className="w-full relative mt-12 pb-16">
          {/* Folders */}
          <div className="flex flex-wrap md:flex-nowrap justify-center md:justify-around items-end gap-8 md:gap-4 relative z-10 px-4 md:px-12">
            {shelfFolders.map((folder, i) => {
              const project = folder.title
              if (!project) return null
              return (
                <div
                  key={i}
                  className={`group relative w-[180px] h-[220px] rounded-lg ${folder.rotate} transition-all duration-500 ease-out hover:-translate-y-[8px] shadow-[0px_10px_20px_rgba(0,0,0,0.03)] hover:shadow-[0px_20px_40px_rgba(0,0,0,0.08)] cursor-pointer`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${folder.gradient} rounded-lg border border-white/50 p-6 flex flex-col justify-between overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-16 h-16 bg-white/20 blur-xl rounded-full -mr-8 -mt-8" />
                    <h3 className={`font-headline-md text-headline-md ${folder.textColor} leading-tight z-10`}>
                      {project.title.split(' ').map((w, wi) => (
                        <span key={wi}>{w}<br /></span>
                      ))}
                    </h3>
                    <div className={`flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${folder.textColor} font-label-caps text-label-caps z-10`}>
                      <span className="ghost-link">Open</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Shelf plank */}
          <div className="absolute bottom-16 left-0 w-full h-[12px] rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] z-0" />

          {/* Timeline Scrubber */}
          <div className="relative w-full max-w-4xl mx-auto mt-16 px-8">
            <div className="absolute top-1/2 left-8 right-8 h-px bg-outline-variant -translate-y-1/2 z-0" />
            <div className="flex justify-between relative z-10">
              {['2021', '2022', '2023', '2024'].map((year, i) => (
                <div key={year} className="flex flex-col items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${i < 2 ? 'bg-secondary shadow-[0_0_10px_rgba(153,68,54,0.4)]' : 'bg-outline-variant'}`} />
                  <span className={`font-label-caps text-label-caps ${i < 2 ? 'text-on-surface-variant' : 'text-outline'}`}>{year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Other Explorations */}
      <section className="max-w-container-max mx-auto px-gutter py-section-padding">
        <header className="mb-12">
          <h2 className="font-headline-md text-headline-md text-primary">Other Explorations</h2>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {explorations.map(({ title, tags, bgGradient, placeholder }) => (
            <article
              key={title}
              className="glass-level-1 p-[40px] rounded-xl flex flex-col gap-6 group hover:glass-level-2 transition-all duration-300 cursor-pointer"
            >
              <div className={`w-full aspect-[4/3] rounded-lg bg-gradient-to-tr ${bgGradient} overflow-hidden relative`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  {placeholder}
                </div>
              </div>
              <div>
                <h3 className="font-headline-md text-primary mb-2" style={{ fontSize: '24px' }}>{title}</h3>
                <div className="flex flex-wrap gap-2 mt-4">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-outline-variant font-label-caps text-label-caps text-on-surface-variant"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

    </main>
  )
}
