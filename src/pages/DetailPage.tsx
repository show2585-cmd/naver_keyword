import { Link, useParams } from "react-router-dom"
import { TrendingUp, Monitor, Smartphone, Flame } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { getKeywordPost } from "@/data"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { TopProducts } from "@/components/TopProducts"
import { RelatedKeywords } from "@/components/RelatedKeywords"
import { competitionLabel, formatNumber, totalVolume } from "@/lib/competition"

export function DetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getKeywordPost(slug) : undefined

  if (!post) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-10">
        <p className="mb-4 text-muted-foreground">해당 분석글을 찾을 수 없습니다.</p>
        <Link to="/" className="text-primary font-semibold">
          목록으로 돌아가기
        </Link>
      </main>
    )
  }

  const comp = competitionLabel(post.stats.compIdx)

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <Link
        to="/"
        className="mb-6 inline-block text-[13px] font-semibold uppercase tracking-[1.4px] text-muted-foreground hover:text-foreground"
      >
        ← 목록으로
      </Link>

      <div className="mb-3 flex items-center gap-2">
        <Badge variant="outline" className="rounded-full border-border text-[10.5px] font-semibold uppercase text-muted-foreground">
          {post.category}
        </Badge>
        <Badge className={`rounded-full border text-[10.5px] font-semibold ${comp.className}`}>
          {comp.text}
        </Badge>
        <span className="text-[13px] text-muted-foreground">{post.date}</span>
      </div>

      <h1 className="mb-6 text-2xl font-bold leading-tight">{post.title}</h1>

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile icon={TrendingUp} label="월간 검색량" value={`${formatNumber(totalVolume(post.stats))}회`} />
        <StatTile icon={Monitor} label="PC 검색량" value={`${formatNumber(post.stats.monthlyPcQcCnt)}회`} />
        <StatTile icon={Smartphone} label="모바일 검색량" value={`${formatNumber(post.stats.monthlyMobileQcCnt)}회`} />
        <StatTile icon={Flame} label="경쟁정도" value={post.stats.compIdx} />
      </div>

      <div className="space-y-4 text-[16px] leading-[1.7] text-foreground/90">
        {post.body.split("\n\n").map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <RelatedKeywords keywords={post.relatedKeywords} />

      <TopProducts products={post.topProducts} />
    </main>
  )
}

function StatTile({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <Card className="border-0 bg-card py-4 gap-1">
      <CardContent className="px-4">
        <p className="mb-1.5 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">
          <Icon size={13} className="text-primary" />
          {label}
        </p>
        <p className="font-mono text-[18px] font-bold tabular-nums">{value}</p>
      </CardContent>
    </Card>
  )
}
