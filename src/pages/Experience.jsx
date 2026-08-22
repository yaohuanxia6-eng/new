import Section from '../components/layout/Section'
import ExperienceItem from '../components/shared/ExperienceItem'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <Section className="pt-32">
      <h1 className="mb-2 text-3xl font-bold text-[var(--color-text-primary)]">Experience</h1>
      <p className="mb-10 text-[var(--color-text-secondary)]">Where I've worked.</p>
      <div className="flex flex-col gap-10">
        {experience.map((item, index) => (
          <ExperienceItem key={index} item={item} />
        ))}
      </div>
    </Section>
  )
}
