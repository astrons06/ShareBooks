"use client"

import { useApp } from "@/lib/app-context"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { BookOpen, Brain, Bookmark, UserPlus, Clock, Sparkles } from "lucide-react"

export function HomeFeed() {
  const { setCurrentPage, reports, setSelectedReport, user, bookmarks, setBookmarks } = useApp()

  const toggleBookmark = (reportId: string) => {
    setBookmarks(
      bookmarks.includes(reportId)
        ? bookmarks.filter(id => id !== reportId)
        : [...bookmarks, reportId]
    )
  }

  // Suggested users for sidebar
  const suggestedUsers = [
    { id: "u1", username: "철학산책자", bio: "니체와 하이데거를 사랑합니다", match: 89 },
    { id: "u2", username: "소설읽는밤", bio: "한국 현대소설 탐구 중", match: 85 },
    { id: "u3", username: "과학소년", bio: "우주와 양자역학에 관심", match: 78 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Feed */}
          <main className="flex-1">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-primary/10 to-accent rounded-2xl p-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold text-foreground mb-1">
                    안녕하세요, {user?.username}님!
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    AI가 분석한 당신의 취향과 유사한 독후감을 추천합니다. 
                    독후감을 더 많이 작성할수록 추천이 정확해져요.
                  </p>
                </div>
              </div>
            </div>

            {/* Feed Tabs */}
            <div className="flex items-center gap-4 mb-6 border-b border-border pb-4">
              <button className="text-foreground font-medium pb-2 border-b-2 border-primary">
                <Sparkles className="w-4 h-4 inline-block mr-1" />
                맞춤 추천
              </button>
              <button className="text-muted-foreground hover:text-foreground pb-2 border-b-2 border-transparent">
                <Clock className="w-4 h-4 inline-block mr-1" />
                최신
              </button>
            </div>

            {/* Report Cards */}
            <div className="space-y-6">
              {reports.map((report) => (
                <article 
                  key={report.id}
                  className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors cursor-pointer"
                  onClick={() => {
                    setSelectedReport(report)
                    setCurrentPage("report")
                  }}
                >
                  {/* Similarity Badge */}
                  {report.similarityScore && (
                    <div className="flex items-center gap-2 mb-4">
                      <div className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs">
                        <Brain className="w-3.5 h-3.5" />
                        <span>{report.similarityReason}</span>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4">
                    {/* Book Cover Placeholder */}
                    <div className="w-16 h-24 sm:w-20 sm:h-28 bg-muted rounded-lg flex items-center justify-center shrink-0">
                      <BookOpen className="w-8 h-8 text-muted-foreground" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Book Info */}
                      <div className="mb-2">
                        <h3 className="font-serif font-semibold text-foreground text-lg">
                          {report.bookTitle}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {report.bookAuthor} · {report.bookYear}
                        </p>
                      </div>

                      {/* Excerpt */}
                      <p className="text-foreground/80 text-sm leading-relaxed line-clamp-3 mb-3">
                        {report.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {report.tags.map((tag) => (
                          <span 
                            key={tag}
                            className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Author & Actions */}
                      <div className="flex items-center justify-between">
                        <button 
                          className="text-sm text-muted-foreground hover:text-foreground"
                          onClick={(e) => {
                            e.stopPropagation()
                            setCurrentPage("profile")
                          }}
                        >
                          @{report.username}
                        </button>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">{report.createdAt}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleBookmark(report.id)
                            }}
                            className={`p-1.5 rounded-full transition-colors ${
                              bookmarks.includes(report.id) 
                                ? "bg-primary/10 text-primary" 
                                : "hover:bg-secondary text-muted-foreground"
                            }`}
                          >
                            <Bookmark className={`w-4 h-4 ${bookmarks.includes(report.id) ? "fill-primary" : ""}`} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-8 text-center">
              <Button variant="outline" className="border-border bg-transparent">
                더 보기
              </Button>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 space-y-6">
            {/* User Stats */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-medium text-foreground mb-4">나의 독서 현황</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-semibold text-foreground">0</div>
                  <div className="text-xs text-muted-foreground">작성한 독후감</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold text-foreground">{bookmarks.length}</div>
                  <div className="text-xs text-muted-foreground">북마크</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold text-foreground">0</div>
                  <div className="text-xs text-muted-foreground">팔로워</div>
                </div>
              </div>
              <Button 
                onClick={() => setCurrentPage("write")}
                className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                첫 독후감 작성하기
              </Button>
            </div>

            {/* Suggested Users */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-medium text-foreground mb-4">추천 사용자</h3>
              <div className="space-y-4">
                {suggestedUsers.map((suggestedUser) => (
                  <div key={suggestedUser.id} className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                        <span className="text-sm font-medium text-muted-foreground">
                          {suggestedUser.username[0]}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-foreground text-sm truncate">
                          {suggestedUser.username}
                        </p>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {suggestedUser.bio}
                        </p>
                        <p className="text-xs text-primary mt-0.5">
                          {suggestedUser.match}% 유사
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="shrink-0 h-8 px-2 bg-transparent">
                      <UserPlus className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Reading Preferences */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-medium text-foreground mb-4">나의 관심 분야</h3>
              <div className="flex flex-wrap gap-2">
                {(user?.preferences || ["철학", "소설", "심리학"]).map((pref) => (
                  <span 
                    key={pref}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                  >
                    {pref}
                  </span>
                ))}
              </div>
              <button 
                className="text-sm text-primary hover:underline mt-3"
                onClick={() => setCurrentPage("profile")}
              >
                취향 수정하기
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
