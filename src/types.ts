export interface KeywordStats {
  monthlyPcQcCnt: number
  monthlyMobileQcCnt: number
  compIdx: "낮음" | "중간" | "높음"
  plAvgDepth?: number
  monthlyAvePcClkCnt?: number
  monthlyAveMobileClkCnt?: number
  monthlyAvePcCtr?: number
  monthlyAveMobileCtr?: number
}

export interface TopProduct {
  title: string
  lprice: number | null
  mallName: string | null
  brand: string | null
  category: string | null
}

export interface RelatedKeyword {
  keyword: string
  monthlyPcQcCnt: number
  monthlyMobileQcCnt: number
  compIdx: "낮음" | "중간" | "높음"
}

export interface KeywordPost {
  slug: string
  keyword: string
  category: string
  date: string
  title: string
  body: string
  stats: KeywordStats
  topProducts: TopProduct[]
  relatedKeywords: RelatedKeyword[]
}
