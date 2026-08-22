import { useParams, Link } from 'react-router-dom'
import Section from '../components/layout/Section'
import { projects } from '../data/projects'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <Section className="pt-32">
        <p className="text-[var(--color-text-secondary)]">Project not found.</p>
        <Link to="/projects" className="mt-4 inline-block text-[var(--color-accent)]">
          ← Back to Projects
        </Link>
      </Section>
    )
  }

  return (
    <Section className="pt-32">
      <Link to="/projects" className="mb-8 inline-block text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]">
        ← Back to Projects
      </Link>
      <h1 className="mb-4 text-3xl font-bold text-[var(--color-text-primary)]">{project.title}</h1>
      <p className="text-[var(--color-text-secondary)]">{project.description}</p>
    </Section>
  )
}
