import { Link } from 'react-router-dom'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

export default function ProjectCard({ project }) {
  const { id, title, description, tags = [], coverImage } = project

  return (
    <Link to={`/projects/${id}`}>
      <Card className="group h-full transition-colors hover:border-[var(--color-accent)]">
        {coverImage && (
          <img
            src={coverImage}
            alt={title}
            className="mb-4 h-40 w-full rounded-lg object-cover"
          />
        )}
        <h3 className="mb-2 font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
          {title}
        </h3>
        <p className="mb-4 text-sm text-[var(--color-text-secondary)]">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </Card>
    </Link>
  )
}
