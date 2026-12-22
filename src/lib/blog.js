import posts from '../content/posts.json'

const byName = (a, b) => a.name.localeCompare(b.name)
const unique = (items) => [...new Map(items.map((i) => [i.slug, i])).values()].sort(byName)

export { posts }
export const categories = unique(posts.map((p) => p.category))
export const tags = unique(posts.flatMap((p) => p.tags))

export const archives = [...new Map(posts.map((p) => {
  const d = new Date(p.date)
  const path = `/${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/`
  return [path, { path, label: d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) }]
})).values()]

export const findPost = (slug) => posts.find((p) => p.slug === slug)

export function searchPosts(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return posts.filter((p) => `${p.title} ${p.html.replace(/<[^>]+>/g, ' ')}`.toLowerCase().includes(q))
}
