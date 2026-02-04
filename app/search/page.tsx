import Link from "next/link"
import { Search } from "lucide-react"
import { Suspense } from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SearchQueryClient } from "@/app/search/SearchQueryClient"

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-foreground">검색</h1>
        <Button asChild variant="outline" className="bg-transparent">
          <Link href="/">홈</Link>
        </Button>
      </div>

      <Card className="rounded-2xl p-6">
        <Suspense
          fallback={
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Search className="h-4 w-4" />
              <span>검색어: …</span>
            </div>
          }
        >
          <SearchQueryClient />
        </Suspense>
        <p className="mt-3 text-sm text-muted-foreground">
          결과 리스트/필터/정렬 UI는 추후 구현됩니다.
        </p>
      </Card>
    </div>
  )
}

