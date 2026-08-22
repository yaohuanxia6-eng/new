import { useParams, Link } from 'react-router-dom'
import Section from '../components/layout/Section'
import { posts } from '../data/posts'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <Section className="pt-32">
        <p className="text-[var(--color-text-secondary)]">Post not found.</p>
        <Link to="/blog" className="mt-4 inline-block text-[var(--color-accent)]">
          ← Back to Blog
        </Link>
      </Section>
    )
  }

  return (
    <Section className="pt-32">
      <Link to="/blog" className="mb-8 inline-block text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]">
        ← Back to Blog
      </Link>
      <p className="mb-2 text-xs text-[var(--color-text-secondary)]">{post.date}</p>
      <h1 className="mb-6 text-3xl font-bold text-[var(--color-text-primary)]">{post.title}</h1>
      <div className="prose max-w-none text-[var(--color-text-secondary)]">
        <p>{post.content || post.excerpt}</p>
      </div>
    </Section>
  )
}
