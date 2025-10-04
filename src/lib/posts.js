// Lightweight helper to load markdown modules with frontmatter.
// Returns an array of { frontmatter, Content } objects.
const modules = import.meta.glob('../content/*.md', { eager: true })

const posts = []
for (const key in modules) {
  const m = modules[key]
  if (m && m.frontmatter) {
    posts.push({ frontmatter: m.frontmatter, Content: m.default })
  }
}

export function getPosts() {
  return posts
}

export function findBySlug(slug) {
  return posts.find(p => p.frontmatter && p.frontmatter.slug === slug)
}
