import { Link } from "react-router-dom"
import { TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { KeywordPost } from "@/types"
import { competitionLabel, formatNumber, totalVolume } from "@/lib/competition"

export function KeywordCard({ post }: { post: KeywordPost }) {
  const comp = competitionLabel(post.stats.compIdx)

  return (
    <Link to={`/keywords/${post.slug}`}>
      <Card className="h-full gap-3 border-0 bg-card py-5 transition-colors hover:bg-accent hover:shadow-elevated">
        <CardHeader>
          <div className="mb-1 flex items-center gap-2">
            <Badge variant="outline" className="rounded-full border-border text-[10.5px] font-semibold uppercase text-muted-foreground">
              {post.category}
            </Badge>
            <Badge className={`rounded-full border text-[10.5px] font-semibold ${comp.className}`}>
              {comp.text}
            </Badge>
          </div>
          <CardTitle className="text-[16px] leading-snug font-bold">
            {post.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[16px] font-bold tabular-nums text-foreground">
              <TrendingUp size={15} className="text-primary" />
              {formatNumber(totalVolume(post.stats))}
              <span className="font-sans text-[12px] font-normal text-muted-foreground">회/월</span>
            </span>
            <span className="text-[12px] text-muted-foreground">{post.date}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
