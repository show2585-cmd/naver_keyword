import type { TopProduct } from "@/types"
import { Card, CardContent } from "@/components/ui/card"
import { formatNumber } from "@/lib/competition"

export function TopProducts({ products }: { products: TopProduct[] }) {
  if (!products || products.length === 0) return null

  return (
    <section className="mt-10">
      <h2 className="mb-1 text-[15px] font-bold uppercase tracking-[1.4px] text-muted-foreground">
        이 키워드로 검색하면 나오는 상품
      </h2>
      <p className="mb-4 text-[13px] text-muted-foreground">
        네이버쇼핑 검색 결과 상위 노출 상품입니다. 어떤 상품·가격대가 이 자리를 차지하고 있는지 참고하세요.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {products.map((p, i) => (
          <Card key={i} className="border-0 bg-card py-4 gap-1">
            <CardContent className="px-4">
              <p className="mb-2 line-clamp-2 text-[14px] font-semibold leading-snug">
                {p.title}
              </p>
              <div className="flex items-center justify-between text-[13px] text-muted-foreground">
                <span>{p.mallName ?? "-"}{p.brand ? ` · ${p.brand}` : ""}</span>
                <span className="font-mono font-bold tabular-nums text-foreground">
                  {p.lprice ? `${formatNumber(p.lprice)}원` : "가격정보 없음"}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
