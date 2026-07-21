import type { RelatedKeyword } from "@/types"
import { competitionLabel, formatNumber } from "@/lib/competition"

export function RelatedKeywords({ keywords }: { keywords: RelatedKeyword[] }) {
  if (!keywords || keywords.length === 0) return null

  return (
    <section className="mt-10">
      <h2 className="mb-1 text-[15px] font-bold uppercase tracking-[1.4px] text-muted-foreground">
        함께 써보면 좋은 키워드
      </h2>
      <p className="mb-4 text-[13px] text-muted-foreground">
        같은 카테고리에서 함께 노출되는 실제 키워드입니다. 상품명, 상세페이지, 키워드광고 확장검색에 활용해 유입을 늘려보세요.
      </p>
      <div className="overflow-hidden rounded-lg bg-card">
        <table className="w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] uppercase tracking-wide text-muted-foreground">
              <th className="px-4 py-2.5 font-semibold">키워드</th>
              <th className="px-4 py-2.5 font-semibold">월간 검색량</th>
              <th className="px-4 py-2.5 font-semibold">경쟁정도</th>
            </tr>
          </thead>
          <tbody>
            {keywords.map((k) => {
              const comp = competitionLabel(k.compIdx)
              return (
                <tr key={k.keyword} className="border-b border-border last:border-0">
                  <td className="px-4 py-2.5 font-semibold">{k.keyword}</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums text-muted-foreground">
                    {formatNumber(k.monthlyPcQcCnt + k.monthlyMobileQcCnt)}
                  </td>
                  <td className="px-4 py-2.5">
                    <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${comp.className}`}>
                      {comp.text}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
