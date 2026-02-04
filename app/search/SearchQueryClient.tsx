"use client"

import { useSearchParams } from "next/navigation"
import { Search } from "lucide-react"

export function SearchQueryClient() {
  const params = useSearchParams()
  const q = params.get("q") ?? ""

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Search className="h-4 w-4" />
      <span>
        검색어:{" "}
        <span className="font-medium text-foreground">{q ? q : "(없음)"}</span>
      </span>
    </div>
  )
}

