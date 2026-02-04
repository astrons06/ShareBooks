"use client"

import { Card } from "@/components/ui/card"

export default function LibraryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-foreground">개인 서재</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        작성한 독후감/북마크/태그 기반 아카이빙이 들어갈 영역입니다.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Card className="rounded-2xl p-5">
          <p className="text-sm text-muted-foreground">최근 작성한 독후감</p>
          <p className="mt-2 text-lg font-semibold text-foreground">0개</p>
        </Card>
        <Card className="rounded-2xl p-5">
          <p className="text-sm text-muted-foreground">북마크</p>
          <p className="mt-2 text-lg font-semibold text-foreground">0개</p>
        </Card>
      </div>
    </div>
  )
}

