"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  User,
  BookOpen, 
  Settings,
  Brain,
  Check,
  X,
  Users,
  PenSquare
} from "lucide-react"

const ALL_TAGS = [
  "철학", "소설", "에세이", "시", "심리학", "역사", "과학", "경제", 
  "정치", "사회학", "자기계발", "경영", "예술", "음악", "영화", 
  "종교", "여행", "건강", "기술", "전기", "고전", "미스터리", 
  "SF", "판타지", "로맨스"
]

export function ProfilePage() {
  const { user, setUser, setCurrentPage, reports, setSelectedReport } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [editedUsername, setEditedUsername] = useState(user?.username || "")
  const [editedBio, setEditedBio] = useState(user?.bio || "")
  const [editedPreferences, setEditedPreferences] = useState<string[]>(user?.preferences || [])

  const userReports = reports.filter(r => r.userId === user?.id)

  const togglePreference = (tag: string) => {
    setEditedPreferences(prev => 
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : prev.length < 10 ? [...prev, tag] : prev
    )
  }

  const handleSave = () => {
    if (user) {
      setUser({
        ...user,
        username: editedUsername,
        bio: editedBio,
        preferences: editedPreferences
      })
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedUsername(user?.username || "")
    setEditedBio(user?.bio || "")
    setEditedPreferences(user?.preferences || [])
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Profile Header */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent flex items-center justify-center shrink-0">
              <span className="text-3xl font-semibold text-primary">
                {user?.username?.[0]?.toUpperCase() || "U"}
              </span>
            </div>

            {/* Info */}
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">사용자명</Label>
                    <Input
                      value={editedUsername}
                      onChange={(e) => setEditedUsername(e.target.value)}
                      className="bg-secondary/50 border-border max-w-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">소개</Label>
                    <Textarea
                      value={editedBio}
                      onChange={(e) => setEditedBio(e.target.value)}
                      placeholder="자신을 소개해 주세요 (독서 취향, 좋아하는 책 등)"
                      className="bg-secondary/50 border-border resize-none"
                      rows={3}
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-semibold text-foreground mb-1">
                    @{user?.username}
                  </h1>
                  <p className="text-muted-foreground mb-4">
                    {user?.bio || "아직 소개가 없습니다."}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <PenSquare className="w-4 h-4" />
                      독후감 {userReports.length}개
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      팔로워 {user?.followers?.length || 0}명
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      팔로잉 {user?.following?.length || 0}명
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 w-full sm:w-auto">
              {isEditing ? (
                <>
                  <Button onClick={handleSave} className="bg-primary text-primary-foreground flex-1 sm:flex-none">
                    <Check className="w-4 h-4 mr-1" />
                    저장
                  </Button>
                  <Button onClick={handleCancel} variant="outline" className="border-border flex-1 sm:flex-none bg-transparent">
                    <X className="w-4 h-4 mr-1" />
                    취소
                  </Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)} variant="outline" className="border-border w-full sm:w-auto">
                  <Settings className="w-4 h-4 mr-2" />
                  프로필 수정
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Preferences */}
          <div className="lg:col-span-1 space-y-6">
            {/* Preferences */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                관심 분야
              </h2>
              
              {isEditing ? (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    최대 10개까지 선택 ({editedPreferences.length}/10)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ALL_TAGS.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => togglePreference(tag)}
                        className={`
                          px-3 py-1 rounded-full text-sm transition-all
                          ${editedPreferences.includes(tag)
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
              ) : (
                <div className="flex flex-wrap gap-2">
                  {(user?.preferences?.length ?? 0) > 0 ? (
                    user?.preferences?.map((pref) => (
                      <span 
                        key={pref}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                      >
                        {pref}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      아직 관심 분야를 설정하지 않았습니다.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* AI Embedding Info */}
            <div className="bg-accent/50 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">AI 프로필</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                AI가 당신의 독후감과 관심 분야를 분석하여 사고 패턴을 파악합니다.
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">분석된 독후감</span>
                  <span className="text-foreground">{userReports.length}개</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">임베딩 정확도</span>
                  <span className="text-foreground">{userReports.length > 0 ? "75%" : "분석 필요"}</span>
                </div>
              </div>
              {userReports.length === 0 && (
                <Button 
                  onClick={() => setCurrentPage("write")}
                  className="w-full mt-4 bg-primary text-primary-foreground"
                  size="sm"
                >
                  첫 독후감 작성하기
                </Button>
              )}
            </div>
          </div>

          {/* Right Column - Reports */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-foreground">작성한 독후감</h2>
              <Button 
                onClick={() => setCurrentPage("write")}
                size="sm"
                className="bg-primary text-primary-foreground"
              >
                <PenSquare className="w-4 h-4 mr-1" />
                새 글 쓰기
              </Button>
            </div>

            {userReports.length === 0 ? (
              <div className="bg-card border border-border rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-medium text-foreground mb-2">아직 작성한 독후감이 없습니다</h3>
                <p className="text-sm text-muted-foreground mb-4 max-w-sm mx-auto">
                  독후감을 작성하면 AI가 당신의 사고 패턴을 분석하여 더 정확한 추천을 제공합니다.
                </p>
                <Button onClick={() => setCurrentPage("write")} className="bg-primary text-primary-foreground">
                  독후감 쓰기
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {userReports.map((report) => (
                  <button
                    key={report.id}
                    onClick={() => {
                      setSelectedReport(report)
                      setCurrentPage("report")
                    }}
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
                        <p className="text-sm text-foreground/70 line-clamp-2">{report.excerpt}</p>
                        <div className="flex items-center gap-2 mt-2">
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
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
