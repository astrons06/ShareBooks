"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  BookOpen, 
  User, 
  FileText,
  Brain,
  Filter,
  X
} from "lucide-react"

type SearchTab = "all" | "reports" | "books" | "users"

export function SearchPage() {
  const { setCurrentPage, reports, setSelectedReport } = useApp()
  const [query, setQuery] = useState("")
  const [activeTab, setActiveTab] = useState<SearchTab>("all")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  const tags = ["철학", "소설", "심리학", "과학", "역사", "에세이", "자기계발"]

  // Filter reports based on query and tags
  const filteredReports = reports.filter(report => {
    const matchesQuery = query === "" || 
      report.bookTitle.toLowerCase().includes(query.toLowerCase()) ||
      report.bookAuthor.toLowerCase().includes(query.toLowerCase()) ||
      report.content.toLowerCase().includes(query.toLowerCase()) ||
      report.username.toLowerCase().includes(query.toLowerCase())
    
    const matchesTags = selectedTags.length === 0 || 
      selectedTags.some(tag => report.tags.includes(tag))
    
    return matchesQuery && matchesTags
  })

  // Simulated book results
  const bookResults = [
    { id: "b1", title: "데미안", author: "헤르만 헤세", year: "1919", reportsCount: 23 },
    { id: "b2", title: "소크라테스의 변명", author: "플라톤", year: "기원전 399년", reportsCount: 15 },
    { id: "b3", title: "코스모스", author: "칼 세이건", year: "1980", reportsCount: 31 },
  ].filter(book => 
    query === "" || 
    book.title.toLowerCase().includes(query.toLowerCase()) ||
    book.author.toLowerCase().includes(query.toLowerCase())
  )

  // Simulated user results
  const userResults = [
    { id: "u1", username: "김철학", bio: "철학 서적 탐구자", reportsCount: 23, match: 92 },
    { id: "u2", username: "문학소녀", bio: "소설 애호가", reportsCount: 45, match: 87 },
    { id: "u3", username: "과학탐험가", bio: "우주와 물리학에 관심", reportsCount: 18, match: 78 },
  ].filter(user =>
    query === "" || user.username.toLowerCase().includes(query.toLowerCase())
  )

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const tabs = [
    { id: "all" as SearchTab, label: "전체" },
    { id: "reports" as SearchTab, label: "독후감", count: filteredReports.length },
    { id: "books" as SearchTab, label: "도서", count: bookResults.length },
    { id: "users" as SearchTab, label: "사용자", count: userResults.length },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-foreground mb-6">검색</h1>
          
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="책 제목, 저자, 독후감 내용, 사용자명으로 검색..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-12 text-lg bg-card border-border"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-secondary rounded-full"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            )}
          </div>

          {/* Filter Toggle */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${activeTab === tab.id 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }
                  `}
                >
                  {tab.label}
                  {tab.count !== undefined && (
                    <span className="ml-1 opacity-70">({tab.count})</span>
                  )}
                </button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className={`border-border ${showFilters ? "bg-secondary" : ""}`}
            >
              <Filter className="w-4 h-4 mr-1" />
              필터
              {selectedTags.length > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-primary text-primary-foreground rounded text-xs">
                  {selectedTags.length}
                </span>
              )}
            </Button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-4 p-4 bg-card border border-border rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-foreground">태그 필터</span>
                {selectedTags.length > 0 && (
                  <button
                    onClick={() => setSelectedTags([])}
                    className="text-xs text-primary hover:underline"
                  >
                    초기화
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`
                      px-3 py-1 rounded-full text-sm transition-all
                      ${selectedTags.includes(tag)
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }
                    `}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI Similarity Notice */}
        {query && (
          <div className="bg-accent/50 rounded-xl p-4 mb-6 flex items-start gap-3">
            <Brain className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-foreground">
                AI가 검색 결과를 당신의 취향 유사도 순으로 정렬합니다
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                더 정확한 결과를 위해 독후감을 더 많이 작성해 보세요
              </p>
            </div>
          </div>
        )}

        {/* Results */}
        {!query && selectedTags.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-medium text-foreground mb-2">무엇을 찾고 계신가요?</h2>
            <p className="text-muted-foreground">
              책 제목, 저자, 독후감 내용, 사용자명으로 검색해 보세요
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Reports Results */}
            {(activeTab === "all" || activeTab === "reports") && filteredReports.length > 0 && (
              <section>
                {activeTab === "all" && (
                  <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    독후감 ({filteredReports.length})
                  </h2>
                )}
                <div className="space-y-4">
                  {filteredReports.slice(0, activeTab === "all" ? 3 : undefined).map((report) => (
                    <button
                      key={report.id}
                      onClick={() => {
                        setSelectedReport(report)
                        setCurrentPage("report")
                      }}
                      className="w-full text-left bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors"
                    >
                      {report.similarityScore && (
                        <div className="mb-3">
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent text-accent-foreground rounded-full text-xs">
                            <Brain className="w-3 h-3" />
                            {report.similarityScore}% 유사
                          </span>
                        </div>
                      )}
                      <div className="flex gap-4">
                        <div className="w-14 h-20 bg-muted rounded-lg flex items-center justify-center shrink-0">
                          <BookOpen className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-foreground">{report.bookTitle}</h3>
                          <p className="text-sm text-muted-foreground">{report.bookAuthor} · @{report.username}</p>
                          <p className="text-sm text-foreground/70 line-clamp-2 mt-2">{report.excerpt}</p>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {report.tags.map((tag) => (
                              <span key={tag} className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-xs">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                {activeTab === "all" && filteredReports.length > 3 && (
                  <button
                    onClick={() => setActiveTab("reports")}
                    className="w-full mt-4 py-3 text-sm text-primary hover:underline"
                  >
                    독후감 {filteredReports.length - 3}개 더 보기
                  </button>
                )}
              </section>
            )}

            {/* Books Results */}
            {(activeTab === "all" || activeTab === "books") && bookResults.length > 0 && (
              <section>
                {activeTab === "all" && (
                  <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    도서 ({bookResults.length})
                  </h2>
                )}
                <div className="space-y-4">
                  {bookResults.slice(0, activeTab === "all" ? 3 : undefined).map((book) => (
                    <div
                      key={book.id}
                      className="bg-card border border-border rounded-xl p-5 flex items-center gap-4"
                    >
                      <div className="w-16 h-24 bg-muted rounded-lg flex items-center justify-center shrink-0">
                        <BookOpen className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{book.title}</h3>
                        <p className="text-sm text-muted-foreground">{book.author} · {book.year}</p>
                        <p className="text-xs text-primary mt-2">독후감 {book.reportsCount}개</p>
                      </div>
                      <Button size="sm" variant="outline" className="border-border bg-transparent">
                        독후감 보기
                      </Button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Users Results */}
            {(activeTab === "all" || activeTab === "users") && userResults.length > 0 && (
              <section>
                {activeTab === "all" && (
                  <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    사용자 ({userResults.length})
                  </h2>
                )}
                <div className="space-y-4">
                  {userResults.slice(0, activeTab === "all" ? 3 : undefined).map((user) => (
                    <div
                      key={user.id}
                      className="bg-card border border-border rounded-xl p-5 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                          <span className="font-medium text-muted-foreground">
                            {user.username[0]}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">@{user.username}</h3>
                          <p className="text-sm text-muted-foreground">{user.bio}</p>
                          <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                            <span>독후감 {user.reportsCount}개</span>
                            <span className="text-primary">{user.match}% 유사</span>
                          </div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="border-border bg-transparent">
                        팔로우
                      </Button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* No Results */}
            {filteredReports.length === 0 && bookResults.length === 0 && userResults.length === 0 && (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-muted-foreground" />
                </div>
                <h2 className="text-xl font-medium text-foreground mb-2">검색 결과가 없습니다</h2>
                <p className="text-muted-foreground">
                  다른 검색어나 필터를 시도해 보세요
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
