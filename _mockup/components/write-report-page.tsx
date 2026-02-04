"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  BookOpen, 
  ArrowLeft, 
  Bold, 
  Italic, 
  List, 
  Quote, 
  Eye, 
  Save,
  Brain,
  Check,
  Search
} from "lucide-react"

const AVAILABLE_TAGS = [
  "철학", "소설", "에세이", "시", "심리학", "역사", "과학", "경제", 
  "정치", "사회학", "자기계발", "경영", "예술", "음악", "영화", 
  "종교", "여행", "건강", "기술", "전기", "고전", "미스터리", 
  "SF", "판타지", "로맨스"
]

export function WriteReportPage() {
  const { setCurrentPage, user, reports, setReports } = useApp()
  const [isPreview, setIsPreview] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [bookTitle, setBookTitle] = useState("")
  const [bookAuthor, setBookAuthor] = useState("")
  const [bookYear, setBookYear] = useState("")
  const [content, setContent] = useState("")
  const [visibility, setVisibility] = useState<"public" | "private">("public")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [showBookSearch, setShowBookSearch] = useState(false)

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : prev.length < 5 ? [...prev, tag] : prev
    )
  }

  const handleSave = async () => {
    if (!bookTitle || !content) return
    
    setIsSaving(true)
    
    // Simulate AI embedding generation
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const newReport = {
      id: `report-${Date.now()}`,
      userId: user?.id || "user-new",
      username: user?.username || "사용자",
      bookTitle,
      bookAuthor,
      bookYear,
      content,
      excerpt: content.slice(0, 200) + "...",
      tags: selectedTags,
      visibility,
      createdAt: new Date().toISOString().split("T")[0],
      comments: [],
      bookmarks: 0
    }
    
    setReports([newReport, ...reports])
    setIsSaving(false)
    setCurrentPage("home")
  }

  const insertQuote = () => {
    setContent(prev => prev + '\n\n> "인용문을 입력하세요"\n\n')
  }

  // Sample book search results
  const bookSearchResults = [
    { title: "데미안", author: "헤르만 헤세", year: "1919" },
    { title: "변신", author: "프란츠 카프카", year: "1915" },
    { title: "1984", author: "조지 오웰", year: "1949" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setCurrentPage("home")}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground">독후감 작성</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => setIsPreview(!isPreview)}
                className="border-border"
              >
                <Eye className="w-4 h-4 mr-2" />
                {isPreview ? "편집" : "미리보기"}
              </Button>
              <Button
                onClick={handleSave}
                disabled={!bookTitle || !content || isSaving}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isSaving ? (
                  <>
                    <Brain className="w-4 h-4 mr-2 animate-pulse" />
                    AI 분석 중...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    저장하기
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {isPreview ? (
          /* Preview Mode */
          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="flex gap-6 mb-6">
              <div className="w-24 h-36 bg-muted rounded-lg flex items-center justify-center shrink-0">
                <BookOpen className="w-10 h-10 text-muted-foreground" />
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold text-foreground mb-2">
                  {bookTitle || "책 제목"}
                </h1>
                <p className="text-muted-foreground">
                  {bookAuthor || "저자"} · {bookYear || "출판연도"}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {selectedTags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="prose prose-slate max-w-none">
              <div className="font-serif text-foreground leading-relaxed whitespace-pre-wrap">
                {content || "독후감 내용이 여기에 표시됩니다."}
              </div>
            </div>
          </div>
        ) : (
          /* Edit Mode */
          <div className="space-y-8">
            {/* Book Selection */}
            <section className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                책 정보
              </h2>
              
              {/* Book Search */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="책 제목으로 검색..."
                  className="pl-10 bg-secondary/50 border-border"
                  onFocus={() => setShowBookSearch(true)}
                  onBlur={() => setTimeout(() => setShowBookSearch(false), 200)}
                />
                {showBookSearch && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10">
                    {bookSearchResults.map((book, i) => (
                      <button
                        key={i}
                        className="w-full px-4 py-3 text-left hover:bg-secondary transition-colors flex items-center gap-3"
                        onClick={() => {
                          setBookTitle(book.title)
                          setBookAuthor(book.author)
                          setBookYear(book.year)
                          setShowBookSearch(false)
                        }}
                      >
                        <div className="w-8 h-12 bg-muted rounded flex items-center justify-center shrink-0">
                          <BookOpen className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{book.title}</div>
                          <div className="text-sm text-muted-foreground">{book.author} · {book.year}</div>
                        </div>
                      </button>
                    ))}
                    <div className="px-4 py-2 text-sm text-muted-foreground border-t border-border">
                      찾는 책이 없다면 직접 입력하세요
                    </div>
                  </div>
                )}
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-2">
                  <Label className="text-foreground">책 제목 *</Label>
                  <Input
                    value={bookTitle}
                    onChange={(e) => setBookTitle(e.target.value)}
                    placeholder="예: 데미안"
                    className="bg-secondary/50 border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">출판연도</Label>
                  <Input
                    value={bookYear}
                    onChange={(e) => setBookYear(e.target.value)}
                    placeholder="예: 1919"
                    className="bg-secondary/50 border-border"
                  />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <Label className="text-foreground">저자</Label>
                <Input
                  value={bookAuthor}
                  onChange={(e) => setBookAuthor(e.target.value)}
                  placeholder="예: 헤르만 헤세"
                  className="bg-secondary/50 border-border"
                />
              </div>
            </section>

            {/* Content Editor */}
            <section className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-foreground mb-4">독후감 내용 *</h2>
              
              {/* Toolbar */}
              <div className="flex items-center gap-1 p-2 bg-secondary/50 rounded-lg mb-4">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Bold className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Italic className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <List className="w-4 h-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-2" />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 px-3"
                  onClick={insertQuote}
                >
                  <Quote className="w-4 h-4 mr-1" />
                  인용
                </Button>
              </div>

              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="책을 읽고 느낀 점, 인상 깊었던 구절, 생각의 변화 등을 자유롭게 작성해 주세요.

> 인용구는 이런 형식으로 작성할 수 있습니다.

여러 문단으로 나누어 작성하시면 가독성이 좋아집니다."
                className="min-h-[400px] font-serif bg-secondary/30 border-border resize-none leading-relaxed"
              />
              <p className="text-sm text-muted-foreground mt-2">
                {content.length}자 작성
              </p>
            </section>

            {/* Tags */}
            <section className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-foreground mb-2">태그 선택</h2>
              <p className="text-sm text-muted-foreground mb-4">
                최대 5개까지 선택할 수 있습니다 ({selectedTags.length}/5)
              </p>
              <div className="flex flex-wrap gap-2">
                {AVAILABLE_TAGS.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`
                      px-3 py-1.5 rounded-full text-sm transition-all
                      ${selectedTags.includes(tag)
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }
                    `}
                  >
                    {tag}
                    {selectedTags.includes(tag) && (
                      <Check className="inline-block w-3 h-3 ml-1" />
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* Visibility */}
            <section className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-foreground mb-4">공개 설정</h2>
              <Select value={visibility} onValueChange={(v: "public" | "private") => setVisibility(v)}>
                <SelectTrigger className="w-full sm:w-64 bg-secondary/50 border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">공개 - 모든 사용자가 볼 수 있습니다</SelectItem>
                  <SelectItem value="private">비공개 - 나만 볼 수 있습니다</SelectItem>
                </SelectContent>
              </Select>
            </section>

            {/* AI Info */}
            <div className="bg-accent/50 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                <Brain className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground mb-1">AI 임베딩 생성</h3>
                <p className="text-sm text-muted-foreground">
                  저장 시 AI가 독후감의 내용을 분석하여 임베딩을 생성합니다. 
                  이를 통해 비슷한 사고 패턴을 가진 다른 사용자에게 추천됩니다.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
