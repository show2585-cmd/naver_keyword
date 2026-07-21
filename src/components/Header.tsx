import { Link } from "react-router-dom"
import { ThemeToggle } from "@/components/ThemeToggle"

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-black font-bold">
            N
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-tight">
              네이버 검색량 리포트
            </span>
            <span className="font-mono text-[10px] font-medium tracking-wide text-muted-foreground">
              SEARCH VOLUME DATA
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden text-xs font-medium uppercase tracking-[1.4px] text-muted-foreground sm:inline">
            매주 업데이트
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
