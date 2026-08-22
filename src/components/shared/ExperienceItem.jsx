export default function ExperienceItem({ item }) {
  const { company, role, period, description, skills = [] } = item

  return (
    <div className="relative border-l border-[var(--color-border)] pl-6">
      <span className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-bg)]" />
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold text-[var(--color-text-primary)]">{role}</h3>
        <span className="text-xs text-[var(--color-text-secondary)]">{period}</span>
      </div>
      <p className="mb-2 text-sm text-[var(--color-accent)]">{company}</p>
      <p className="mb-3 text-sm text-[var(--color-text-secondary)]">{description}</p>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-[var(--color-surface)] px-2 py-0.5 text-xs text-[var(--color-text-secondary)]"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
