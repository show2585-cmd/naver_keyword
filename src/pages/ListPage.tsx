import { keywordPosts } from "@/data"
import { KeywordCard } from "@/components/KeywordCard"
import { FeaturedPost } from "@/components/FeaturedPost"
import { DataMethodology } from "@/components/DataMethodology"

export function ListPage() {
  const [latest, ...rest] = keywordPosts

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="mb-1 text-2xl font-bold">네이버 검색량 리포트</h1>
      <p className="mb-8 text-[15px] text-muted-foreground">
        네이버 검색광고 데이터를 기반으로, 쇼핑몰 판매자를 위해 매주 자동으로 실제 검색량과 경쟁정도를 분석해드립니다.
      </p>

      {latest && <FeaturedPost post={latest} />}

      {rest.length > 0 && (
        <>
          <h2 className="mb-4 text-[15px] font-bold uppercase tracking-[1.4px] text-muted-foreground">
            지난 분석
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <KeywordCard key={post.slug} post={post} />
            ))}
          </div>
        </>
      )}

      {keywordPosts.length === 0 && (
        <p className="text-muted-foreground">아직 등록된 분석글이 없습니다.</p>
      )}

      <DataMethodology />
    </main>
  )
}
