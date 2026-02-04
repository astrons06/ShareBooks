"use client"

import * as React from "react"
import { Clock, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ReportCard } from "@/components/posts/ReportCard"
import type { BookReport, SuggestedUser } from "@/components/posts/types"
import { SuggestedUsersCard } from "@/components/posts/SuggestedUsersCard"
import { WelcomeBanner } from "@/components/posts/WelcomeBanner"

export function ReportFeed({
  reports,
  suggestedUsers,
}: {
  reports: BookReport[]
  suggestedUsers: SuggestedUser[]
}) {
  const [bookmarks, setBookmarks] = React.useState<string[]>([])
  const [activeTab, setActiveTab] = React.useState<"recommended" | "latest">(
    "recommended",
  )

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-8 lg:flex-row">
        <main className="flex-1">
          <WelcomeBanner username="독서가" />

          <div className="mb-6 mt-8 flex items-center gap-4 border-b border-border pb-4">
            <button
              type="button"
              onClick={() => setActiveTab("recommended")}
              className={
                activeTab === "recommended"
                  ? "border-b-2 border-primary pb-2 font-medium text-foreground"
                  : "border-b-2 border-transparent pb-2 text-muted-foreground hover:text-foreground"
              }
            >
              <Sparkles className="mr-1 inline-block h-4 w-4" />
              맞춤 추천
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("latest")}
              className={
                activeTab === "latest"
                  ? "border-b-2 border-primary pb-2 font-medium text-foreground"
                  : "border-b-2 border-transparent pb-2 text-muted-foreground hover:text-foreground"
              }
            >
              <Clock className="mr-1 inline-block h-4 w-4" />
              최신
            </button>
          </div>

          <div className="space-y-6">
            {reports.map((r) => (
              <ReportCard
                key={r.id}
                report={r}
                bookmarked={bookmarks.includes(r.id)}
                onToggleBookmark={() => toggleBookmark(r.id)}
                onOpen={() => {
                  // App Router로 상세 페이지가 생기면 /reports/[id]로 연결
                }}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button variant="outline" className="border-border bg-transparent">
              더 보기
            </Button>
          </div>
        </main>

        <aside className="w-full shrink-0 space-y-6 lg:w-80">
          <Card className="rounded-2xl p-5">
            <h3 className="mb-4 font-medium text-foreground">나의 독서 현황</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-semibold text-foreground">0</div>
                <div className="text-xs text-muted-foreground">작성한 독후감</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-foreground">
                  {bookmarks.length}
                </div>
                <div className="text-xs text-muted-foreground">북마크</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-foreground">0</div>
                <div className="text-xs text-muted-foreground">팔로워</div>
              </div>
            </div>
            <Button className="mt-4 w-full" type="button">
              첫 독후감 작성하기
            </Button>
          </Card>

          <SuggestedUsersCard users={suggestedUsers} />

          <Card className="rounded-2xl p-5">
            <h3 className="mb-4 font-medium text-foreground">나의 관심 분야</h3>
            <div className="flex flex-wrap gap-2">
              {["철학", "소설", "심리학"].map((pref) => (
                <span
                  key={pref}
                  className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                >
                  {pref}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="mt-3 text-sm text-primary hover:underline"
            >
              취향 수정하기
            </button>
          </Card>
        </aside>
      </div>
    </div>
  )
}

