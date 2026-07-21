import type { KeywordPost } from "@/types"

const modules = import.meta.glob("./keywords/*.json", { eager: true }) as Record<
  string,
  { default: KeywordPost }
>

export const keywordPosts: KeywordPost[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => b.date.localeCompare(a.date))

export function getKeywordPost(slug: string): KeywordPost | undefined {
  return keywordPosts.find((p) => p.slug === slug)
}
