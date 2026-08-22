import { Link } from 'react-router-dom'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

export default function BlogCard({ post }) {
  const { slug, title, excerpt, date, tags = [] } = post

  return (
    <Link to={`/blog/${slug}`}>
      <Card className="group h-full transition-colors hover:border-[var(--color-accent)]">
        <p className="mb-2 text-xs text-[var(--color-text-secondary)]">{date}</p>
        <h3 className="mb-2 font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
          {title}
        </h3>
        <p className="mb-4 text-sm text-[var(--color-text-secondary)]">{excerpt}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </Card>
    </Link>
  )
}
