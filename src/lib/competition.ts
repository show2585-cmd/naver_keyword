import type { KeywordStats } from "@/types"

export function competitionLabel(compIdx: KeywordStats["compIdx"]) {
  switch (compIdx) {
    case "낮음":
      return { text: "경쟁 낮음", className: "bg-primary/15 text-primary border-primary/30" }
    case "중간":
      return { text: "경쟁 중간", className: "bg-[var(--warning)]/15 text-[var(--warning)] border-[var(--warning)]/30" }
    case "높음":
      return { text: "경쟁 높음", className: "bg-destructive/15 text-destructive border-destructive/30" }
  }
}

export function totalVolume(stats: KeywordStats) {
  return stats.monthlyPcQcCnt + stats.monthlyMobileQcCnt
}

export function formatNumber(n: number) {
  return n.toLocaleString("ko-KR")
}
