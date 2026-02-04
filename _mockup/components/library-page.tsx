"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { 
  BookOpen, 
  Bookmark, 
  RefreshCw, 
  Users, 
  PenSquare,
  Brain,
  Clock,
  TrendingUp
} from "lucide-react"

type TabType = "reports" | "bookmarks" | "rereads" | "following"

export function LibraryPage() {
  const { setCurrentPage, reports, bookmarks, user, setSelectedReport } = useApp()
  const [activeTab, setActiveTab] = useState<TabType>("reports")

  // Filter user's own reports
  const myReports = reports.filter(r => r.userId === user?.id)
  
  // Get bookmarked reports
  const bookmarkedReports = reports.filter(r => bookmarks.includes(r.id))

  // Simulated re-read books
  const rereadBooks = [
    { id: "r1", title: "데미안", author: "헤르만 헤세", rereadCount: 3, lastRead: "2024-01" },
    { id: "r2", title: "소크라테스의 변명", author: "플라톤", rereadCount: 2, lastRead: "2023-12" },
  ]

  // Simulated following users
  const followingUsers = [
    { id: "f1", username: "김철학", bio: "철학 서적 탐구자", reportsCount: 23, match: 92 },
    { id: "f2", username: "문학소녀", bio: "소설 애호가", reportsCount: 45, match: 87 },
  ]

  // Analytics data
  const analytics = {
    totalBooks: myReports.length + bookmarkedReports.length,
    totalReports: myReports.length,
    topTags: ["철학", "소설", "심리학"],
    readingStreak: 7
  }

  const tabs = [
    { id: "reports" as TabType, label: "내 독후감", icon: PenSquare, count: myReports.length },
    { id: "bookmarks" as TabType, label: "북마크", icon: Bookmark, count: bookmarkedReports.length },
    { id: "rereads" as TabType, label: "재독 도서", icon: RefreshCw, count: rereadBooks.length },
    { id: "following" as TabType, label: "팔로잉", icon: Users, count: followingUsers.length },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-foreground mb-2">개인 서재</h1>
          <p className="text-muted-foreground">나의 독서 기록과 저장한 글을 관리하세요</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mb-6 border-b border-border pb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${activeTab === tab.id 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }
                  `}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                  <span className={`
                    px-1.5 py-0.5 rounded text-xs
                    ${activeTab === tab.id ? "bg-primary-foreground/20" : "bg-muted"}
                  `}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "reports" && (
              <div className="space-y-4">
                {myReports.length === 0 ? (
                  <div className="bg-card border border-border rounded-2xl p-12 text-center">
                    <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <PenSquare className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="font-medium text-foreground mb-2">아직 작성한 독후감이 없습니다</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      첫 독후감을 작성하고 독서 여정을 기록해 보세요
                    </p>
                    <Button onClick={() => setCurrentPage("write")} className="bg-primary text-primary-foreground">
                      <PenSquare className="w-4 h-4 mr-2" />
                      독후감 쓰기
                    </Button>
                  </div>
                ) : (
                  myReports.map((report) => (
                    <ReportCard 
                      key={report.id} 
                      report={report} 
                      onClick={() => {
                        setSelectedReport(report)
                        setCurrentPage("report")
                      }}
                    />
                  ))
                )}
              </div>
            )}

            {activeTab === "bookmarks" && (
              <div className="space-y-4">
                {bookmarkedReports.length === 0 ? (
                  <div className="bg-card border border-border rounded-2xl p-12 text-center">
                    <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Bookmark className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="font-medium text-foreground mb-2">저장한 독후감이 없습니다</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      마음에 드는 독후감을 북마크하여 나중에 다시 읽어보세요
                    </p>
                    <Button onClick={() => setCurrentPage("home")} variant="outline" className="border-border">
                      피드 둘러보기
                    </Button>
                  </div>
                ) : (
                  bookmarkedReports.map((report) => (
                    <ReportCard 
                      key={report.id} 
                      report={report} 
                      onClick={() => {
                        setSelectedReport(report)
                        setCurrentPage("report")
                      }}
                    />
                  ))
                )}
              </div>
            )}

            {activeTab === "rereads" && (
              <div className="space-y-4">
                {rereadBooks.map((book) => (
                  <div 
                    key={book.id}
                    className="bg-card border border-border rounded-xl p-5 flex items-center gap-4"
                  >
                    <div className="w-14 h-20 bg-muted rounded-lg flex items-center justify-center shrink-0">
                      <BookOpen className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{book.title}</h3>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <RefreshCw className="w-3.5 h-3.5" />
                          {book.rereadCount}회 읽음
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          마지막 독서: {book.lastRead}
                        </span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="border-border bg-transparent">
                      독후감 쓰기
                    </Button>
                  </div>
                ))}
                <div className="bg-accent/50 rounded-xl p-5 flex items-start gap-4">
                  <Brain className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-1">AI 재독 추천</h4>
                    <p className="text-sm text-muted-foreground">
                      과거 독후감 분석 결과, "변신 - 프란츠 카프카"를 다시 읽어보시는 것을 추천합니다.
                      새로운 관점에서 읽어보세요.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "following" && (
              <div className="space-y-4">
                {followingUsers.map((followedUser) => (
                  <div 
                    key={followedUser.id}
                    className="bg-card border border-border rounded-xl p-5 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                        <span className="font-medium text-muted-foreground">
                          {followedUser.username[0]}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">@{followedUser.username}</h3>
                        <p className="text-sm text-muted-foreground">{followedUser.bio}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                          <span>독후감 {followedUser.reportsCount}개</span>
                          <span className="text-primary">{followedUser.match}% 유사</span>
                        </div>
                      </div>
                    </div>
                    <Button size="sm" variant="secondary">
                      팔로잉
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar - Analytics */}
          <aside className="w-full lg:w-80 shrink-0 space-y-6">
            {/* Reading Stats */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-medium text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                독서 통계
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-secondary/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-semibold text-foreground">{analytics.totalReports}</div>
                  <div className="text-xs text-muted-foreground">작성한 독후감</div>
                </div>
                <div className="bg-secondary/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-semibold text-foreground">{bookmarkedReports.length}</div>
                  <div className="text-xs text-muted-foreground">저장한 글</div>
                </div>
                <div className="bg-secondary/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-semibold text-foreground">{rereadBooks.length}</div>
                  <div className="text-xs text-muted-foreground">재독 도서</div>
                </div>
                <div className="bg-secondary/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-semibold text-foreground">{analytics.readingStreak}</div>
                  <div className="text-xs text-muted-foreground">연속 독서일</div>
                </div>
              </div>
            </div>

            {/* Top Tags */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-medium text-foreground mb-4">자주 읽는 분야</h3>
              <div className="space-y-3">
                {analytics.topTags.map((tag, i) => (
                  <div key={tag} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                      {i + 1}
                    </div>
                    <span className="text-foreground">{tag}</span>
                    <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${100 - i * 25}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button 
                className="text-sm text-primary hover:underline mt-4"
                onClick={() => setCurrentPage("profile")}
              >
                취향 수정하기
              </button>
            </div>

            {/* Completion Rate */}
            <div className="bg-gradient-to-br from-primary/10 to-accent rounded-2xl p-5">
              <h3 className="font-medium text-foreground mb-3">이번 달 목표</h3>
              <div className="flex items-center gap-4 mb-3">
                <div className="relative w-16 h-16">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="text-secondary"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeDasharray="60, 100"
                      className="text-primary"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-foreground">
                    60%
                  </span>
                </div>
                <div>
                  <div className="text-sm text-foreground">3/5 권 완료</div>
                  <div className="text-xs text-muted-foreground">2권 더 읽어보세요!</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

// Helper component for report cards
function ReportCard({ 
  report, 
  onClick 
}: { 
  report: { 
    id: string
    bookTitle: string
    bookAuthor: string
    excerpt: string
    tags: string[]
    createdAt: string
    visibility: string
  }
  onClick: () => void 
}) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors"
    >
      <div className="flex gap-4">
        <div className="w-14 h-20 bg-muted rounded-lg flex items-center justify-center shrink-0">
          <BookOpen className="w-6 h-6 text-muted-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-medium text-foreground">{report.bookTitle}</h3>
            {report.visibility === "private" && (
              <span className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-xs shrink-0">
                비공개
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-2">{report.bookAuthor}</p>
          <p className="text-sm text-foreground/70 line-clamp-2 mb-2">{report.excerpt}</p>
          <div className="flex items-center gap-2">
            {report.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-xs">
                {tag}
              </span>
            ))}
            <span className="text-xs text-muted-foreground ml-auto">{report.createdAt}</span>
          </div>
        </div>
      </div>
    </button>
  )
}
