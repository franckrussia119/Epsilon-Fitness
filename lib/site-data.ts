import { getContent } from '@/cms/store'

export const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Lists from the editable content, with a web address (slug) for each item.
export function programs() {
  return getContent().programs.items.filter((p) => p.name).map((p) => ({ ...p, slug: slugify(p.slug || p.name) }))
}
export function trainers() {
  return getContent().trainers.items.filter((t) => t.name).map((t) => ({ ...t, slug: slugify(t.slug || t.name) }))
}
export function posts() {
  return getContent().blog.posts.filter((p) => p.title).map((p) => ({ ...p, slug: slugify(p.slug || p.title) }))
}
export type ProgramItem = ReturnType<typeof programs>[number]
export type TrainerItem = ReturnType<typeof trainers>[number]
