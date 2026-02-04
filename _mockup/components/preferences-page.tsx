"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { BookOpen, Brain, Check, Sparkles } from "lucide-react"

const BOOK_TAGS = [
  { id: "philosophy", label: "철학", category: "인문" },
  { id: "novel", label: "소설", category: "문학" },
  { id: "essay", label: "에세이", category: "문학" },
  { id: "poetry", label: "시", category: "문학" },
  { id: "psychology", label: "심리학", category: "인문" },
  { id: "history", label: "역사", category: "인문" },
  { id: "science", label: "과학", category: "자연과학" },
  { id: "economics", label: "경제", category: "사회과학" },
  { id: "politics", label: "정치", category: "사회과학" },
  { id: "sociology", label: "사회학", category: "사회과학" },
  { id: "self-help", label: "자기계발", category: "실용" },
  { id: "business", label: "경영", category: "실용" },
  { id: "art", label: "예술", category: "예술" },
  { id: "music", label: "음악", category: "예술" },
  { id: "film", label: "영화", category: "예술" },
  { id: "religion", label: "종교", category: "인문" },
  { id: "travel", label: "여행", category: "실용" },
  { id: "cooking", label: "요리", category: "실용" },
  { id: "health", label: "건강", category: "실용" },
  { id: "technology", label: "기술", category: "자연과학" },
  { id: "biography", label: "전기", category: "인문" },
  { id: "classic", label: "고전", category: "문학" },
  { id: "mystery", label: "미스터리", category: "문학" },
  { id: "sf", label: "SF", category: "문학" },
  { id: "fantasy", label: "판타지", category: "문학" },
  { id: "romance", label: "로맨스", category: "문학" },
  { id: "children", label: "아동", category: "문학" },
  { id: "education", label: "교육", category: "실용" },
]

const CATEGORIES = ["인문", "문학", "사회과학", "자연과학", "예술", "실용"]

export function PreferencesPage() {
  const { setCurrentPage, user, setUser } = useApp()
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const toggleTag = (tagLabel: string) => {
    setSelectedTags(prev => 
      prev.includes(tagLabel) 
        ? prev.filter(t => t !== tagLabel)
        : [...prev, tagLabel]
    )
  }

  const handleComplete = async () => {
    if (selectedTags.length < 3) return
    
    setIsAnalyzing(true)
    
    // Simulate AI embedding generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    if (user) {
      setUser({
        ...user,
        preferences: selectedTags
      })
    }
    
    setIsAnalyzing(false)
    setCurrentPage("home")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">ShareBooks</span>
          </div>
          <div className="text-sm text-muted-foreground">
            {selectedTags.length}/3 선택 (최소)
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        {/* Progress Indicator */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
              <Check className="w-4 h-4" />
            </div>
            <span className="text-sm text-foreground hidden sm:inline">회원가입</span>
          </div>
          <div className="flex-1 h-px bg-primary" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
              2
            </div>
            <span className="text-sm text-foreground font-medium hidden sm:inline">취향 설정</span>
          </div>
          <div className="flex-1 h-px bg-border" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-secondary text-muted-foreground flex items-center justify-center text-sm font-medium">
              3
            </div>
            <span className="text-sm text-muted-foreground hidden sm:inline">시작하기</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm mb-4">
            <Brain className="w-4 h-4" />
            <span>AI 취향 분석</span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            어떤 분야의 책을 좋아하시나요?
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            관심 있는 분야를 3개 이상 선택해 주세요.<br />
            선택한 취향을 바탕으로 AI가 맞춤 추천을 제공합니다.
          </p>
        </div>

        {/* Tag Selection */}
        <div className="space-y-8 mb-12">
          {CATEGORIES.map((category) => (
            <div key={category}>
              <h3 className="text-sm font-medium text-muted-foreground mb-3">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {BOOK_TAGS.filter(tag => tag.category === category).map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() => toggleTag(tag.label)}
                    className={`
                      px-4 py-2 rounded-full text-sm font-medium transition-all
                      ${selectedTags.includes(tag.label)
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }
                    `}
                  >
                    {tag.label}
                    {selectedTags.includes(tag.label) && (
                      <Check className="inline-block w-4 h-4 ml-1" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Selected Tags Summary */}
        {selectedTags.length > 0 && (
          <div className="bg-card border border-border rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="font-medium text-foreground">선택한 관심 분야</span>
            </div>
            <div className="flex flex-wrap gap-2">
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
        )}

        {/* Action Button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={handleComplete}
            disabled={selectedTags.length < 3 || isAnalyzing}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg"
          >
            {isAnalyzing ? (
              <>
                <Brain className="w-5 h-5 mr-2 animate-pulse" />
                AI가 취향을 분석 중입니다...
              </>
            ) : (
              <>
                완료
                {selectedTags.length < 3 && (
                  <span className="ml-2 text-primary-foreground/70">
                    ({3 - selectedTags.length}개 더 선택)
                  </span>
                )}
              </>
            )}
          </Button>
        </div>

        {/* Info Box */}
        <div className="mt-12 bg-accent/50 rounded-2xl p-6 text-center">
          <p className="text-sm text-muted-foreground">
            선택한 취향은 언제든 프로필에서 수정할 수 있습니다.<br />
            독후감을 작성할수록 AI의 추천이 더 정확해집니다.
          </p>
        </div>
      </main>
    </div>
  )
}
