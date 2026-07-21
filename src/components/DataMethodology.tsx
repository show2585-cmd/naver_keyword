const steps = [
  {
    title: "카테고리 순회",
    desc: "패션의류, 뷰티, 식품, 유아동 등 이커머스 카테고리를 매주 하나씩 순서대로 훑습니다.",
  },
  {
    title: "네이버 검색광고 API 조회",
    desc: "네이버 검색광고 연관키워드 API로 해당 카테고리의 실제 월간 검색량과 경쟁정도를 가져옵니다.",
  },
  {
    title: "중복 제거",
    desc: "이전에 이미 다룬 키워드는 자동으로 제외하고, 아직 소개하지 않은 키워드만 후보로 남깁니다.",
  },
  {
    title: "키워드 선정",
    desc: "일정 검색량 이상인 후보 중 경쟁정도가 낮은 순으로 우선 선정해, 판매자에게 실제로 도움이 될 만한 키워드를 고릅니다.",
  },
  {
    title: "실제 노출 상품 조회",
    desc: "네이버쇼핑 검색 API로 이 키워드 검색 시 상위 노출되는 실제 상품·브랜드·가격대를 함께 가져와 시장 상황을 보여줍니다.",
  },
]

export function DataMethodology() {
  return (
    <section className="mt-14 border-t border-border pt-8">
      <h2 className="mb-1 text-[15px] font-bold uppercase tracking-[1.4px] text-muted-foreground">
        데이터는 이렇게 만들어집니다
      </h2>
      <p className="mb-6 text-[13px] text-muted-foreground">
        사람이 임의로 고르지 않고, 아래 과정을 매주 자동으로 반복해 키워드를 선정합니다.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.title} className="rounded-lg bg-card p-4">
            <span className="mb-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[12px] font-bold text-black">
              {i + 1}
            </span>
            <p className="mb-1 text-[14px] font-bold">{step.title}</p>
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
