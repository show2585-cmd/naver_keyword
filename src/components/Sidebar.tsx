import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Search } from "lucide-react"
import { keywordPosts } from "@/data"
import { formatNumber, totalVolume } from "@/lib/competition"

export function Sidebar() {
  const [query, setQuery] = useState("")
  const location = useLocation()

  const filtered = keywordPosts.filter((p) =>
    p.keyword.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border lg:block">
      <div className="sticky top-[65px] flex h-[calc(100svh-65px)] flex-col">
        <div className="p-4">
          <div className="relative">
            <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="키워드 검색"
              className="w-full rounded-full bg-secondary py-2 pl-8 pr-3 text-[13px] outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 pb-4">
          <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[1.2px] text-muted-foreground">
            전체 키워드 ({keywordPosts.length})
          </p>
          <ul>
            {filtered.map((post) => {
              const isActive = location.pathname === `/keywords/${post.slug}`
              return (
                <li key={post.slug}>
                  <Link
                    to={`/keywords/${post.slug}`}
                    className={`flex items-center justify-between gap-2 rounded-md px-2 py-2 text-[13px] transition-colors ${
                      isActive
                        ? "bg-accent font-semibold text-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    }`}
                  >
                    <span className="truncate">{post.keyword}</span>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums">
                      {formatNumber(totalVolume(post.stats))}
                    </span>
                  </Link>
                </li>
              )
            })}
            {filtered.length === 0 && (
              <li className="px-2 py-2 text-[13px] text-muted-foreground">검색 결과 없음</li>
            )}
          </ul>
        </nav>
      </div>
    </aside>
  )
}
