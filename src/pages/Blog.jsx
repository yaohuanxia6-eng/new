import Section from '../components/layout/Section'
import BlogCard from '../components/shared/BlogCard'
import { posts } from '../data/posts'

export default function Blog() {
  return (
    <Section className="pt-32">
      <h1 className="mb-2 text-3xl font-bold text-[var(--color-text-primary)]">Blog</h1>
      <p className="mb-10 text-[var(--color-text-secondary)]">Thoughts & writing.</p>
      <div className="grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </Section>
  )
}
