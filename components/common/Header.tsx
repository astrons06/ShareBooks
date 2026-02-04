"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { BookOpen, Menu, Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type NavItem = {
  label: string
  href: string
}

// PRD 기반 핵심 플로우에 포함되는 상위 메뉴(추가 페이지는 추후 확장)
const NAV_ITEMS: NavItem[] = [
  { label: "홈", href: "/" },
  { label: "독후감 작성", href: "/write" },
  { label: "개인 서재", href: "/library" },
  { label: "프로필", href: "/profile" },
]

export function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const [isMobileOpen, setIsMobileOpen] = React.useState(false)
  const [q, setQ] = React.useState("")

  React.useEffect(() => {
    // route 이동 시 모바일 메뉴 닫기
    setIsMobileOpen(false)
  }, [pathname])

  const onSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const query = q.trim()
    if (!query) return
    router.push(`/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="hidden text-lg font-semibold text-foreground sm:inline">
            ShareBooks
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden flex-1 md:block" />

        {/* Search (desktop) */}
        <form
          onSubmit={onSubmitSearch}
          className="hidden w-full max-w-md md:block"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              type="search"
              placeholder="책, 독후감, 사용자 검색..."
              className="h-10 w-full border-border bg-secondary/50 pl-10"
            />
          </div>
        </form>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild>
            <Link href="/login">로그인</Link>
          </Button>
        </div>

        {/* Mobile */}
        <button
          className="ml-auto rounded-md p-2 md:hidden"
          aria-label="메뉴 열기"
          onClick={() => setIsMobileOpen((v) => !v)}
        >
          {isMobileOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </div>

      {isMobileOpen ? (
        <div className="border-t border-border bg-card/80 px-4 pb-4 pt-4 md:hidden">
          <form onSubmit={onSubmitSearch} className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                type="search"
                placeholder="책, 독후감, 사용자 검색..."
                className="w-full border-border bg-secondary/50 pl-10"
              />
            </div>
          </form>

          <div className="grid gap-2">
            {NAV_ITEMS.map((item) => (
              <Button key={item.href} variant="outline" className="justify-start" asChild>
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
            <Button asChild>
              <Link href="/login">로그인</Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  )
}

