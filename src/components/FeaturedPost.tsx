import { Link } from "react-router-dom"
import { TrendingUp, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { KeywordPost } from "@/types"
import { competitionLabel, formatNumber, totalVolume } from "@/lib/competition"

export function FeaturedPost({ post }: { post: KeywordPost }) {
  const comp = competitionLabel(post.stats.compIdx)
  const snippet = post.body.split("\n\n")[0]

  return (
    <Link to={`/keywords/${post.slug}`}>
      <div className="mb-10 rounded-xl bg-card p-6 transition-colors hover:bg-accent sm:p-8">
        <div className="mb-3 flex items-center gap-2">
          <Badge className="rounded-full border-0 bg-primary text-[10.5px] font-bold uppercase text-black">
            이번 주
          </Badge>
          <Badge variant="outline" className="rounded-full border-border text-[10.5px] font-semibold uppercase text-muted-foreground">
            {post.category}
          </Badge>
          <Badge className={`rounded-full border text-[10.5px] font-semibold ${comp.className}`}>
            {comp.text}
          </Badge>
        </div>

        <h2 className="mb-3 max-w-2xl text-[22px] font-bold leading-snug sm:text-2xl">
          {post.title}
        </h2>

        <p className="mb-5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground line-clamp-2">
          {snippet}
        </p>

        <div className="flex items-end justify-between">
          <div>
            <p className="mb-1 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[1.2px] text-muted-foreground">
              <TrendingUp size={12} className="text-primary" />
              월간 검색량 · 네이버 검색광고 기준
            </p>
            <p className="font-mono text-[32px] font-bold leading-none tabular-nums sm:text-[38px]">
              {formatNumber(totalVolume(post.stats))}
              <span className="ml-1.5 text-[14px] font-normal text-muted-foreground">회</span>
            </p>
          </div>
          <span className="flex items-center gap-1 pb-1 text-[13px] font-semibold text-primary">
            자세히 보기 <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  )
}
