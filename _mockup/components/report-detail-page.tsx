"use client"

import React from "react"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { 
  BookOpen, 
  ArrowLeft, 
  Bookmark, 
  UserPlus, 
  Brain, 
  MessageCircle,
  Send,
  Sparkles,
  Clock
} from "lucide-react"

export function ReportDetailPage() {
  const { 
    setCurrentPage, 
    selectedReport, 
    bookmarks, 
    setBookmarks,
    reports,
    user 
  } = useApp()
  const [comment, setComment] = useState("")
  const [isFollowing, setIsFollowing] = useState(false)

  if (!selectedReport) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">독후감을 찾을 수 없습니다</p>
          <Button onClick={() => setCurrentPage("home")}>홈으로 돌아가기</Button>
        </div>
      </div>
    )
  }

  const isBookmarked = bookmarks.includes(selectedReport.id)

  const toggleBookmark = () => {
    setBookmarks(
      isBookmarked
        ? bookmarks.filter(id => id !== selectedReport.id)
        : [...bookmarks, selectedReport.id]
    )
  }

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!comment.trim()) return
    // In a real app, this would submit to an API
    setComment("")
  }

  // Find related reports based on tags
  const relatedReports = reports
    .filter(r => 
      r.id !== selectedReport.id && 
      r.tags.some(tag => selectedReport.tags.includes(tag))
    )
    .slice(0, 3)

  // Simulated AI summary
  const aiSummary = `이 독후감은 ${selectedReport.bookTitle}을(를) 읽고 작성된 글로, ${selectedReport.tags.join(", ")} 분야에 대한 깊이 있는 성찰을 담고 있습니다. 작성자는 특히 자아 탐구와 성장이라는 주제에 집중하여 자신만의 해석을 제시합니다.`

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => setCurrentPage("home")}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          피드로 돌아가기
        </Button>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <article className="flex-1">
            {/* Similarity Badge */}
            {selectedReport.similarityScore && (
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm">
                  <Brain className="w-4 h-4" />
                  <span>당신의 취향과 {selectedReport.similarityScore}% 유사한 글입니다</span>
                </div>
              </div>
            )}

            {/* Book Info Header */}
            <div className="bg-card border border-border rounded-2xl p-6 mb-6">
              <div className="flex gap-6">
                <div className="w-24 h-36 bg-muted rounded-lg flex items-center justify-center shrink-0">
                  <BookOpen className="w-10 h-10 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <h1 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
                    {selectedReport.bookTitle}
                  </h1>
                  <p className="text-muted-foreground mb-4">
                    {selectedReport.bookAuthor} · {selectedReport.bookYear}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedReport.tags.map((tag) => (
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
            </div>

            {/* Author Info */}
            <div className="flex items-center justify-between bg-secondary/30 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-sm font-medium text-muted-foreground">
                    {selectedReport.username[0]}
                  </span>
                </div>
                <div>
                  <button 
                    className="font-medium text-foreground hover:text-primary"
                    onClick={() => setCurrentPage("profile")}
                  >
                    @{selectedReport.username}
                  </button>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedReport.createdAt}
                  </div>
                </div>
              </div>
              <Button
                variant={isFollowing ? "secondary" : "outline"}
                size="sm"
                onClick={() => setIsFollowing(!isFollowing)}
                className="border-border"
              >
                <UserPlus className="w-4 h-4 mr-1" />
                {isFollowing ? "팔로잉" : "팔로우"}
              </Button>
            </div>

            {/* AI Summary */}
            <div className="bg-accent/50 border border-accent rounded-xl p-5 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">AI 요약</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {aiSummary}
              </p>
            </div>

            {/* Report Content */}
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-6">
              <div className="font-serif text-foreground leading-relaxed whitespace-pre-wrap text-lg">
                {selectedReport.content}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 mb-8">
              <Button
                variant={isBookmarked ? "default" : "outline"}
                onClick={toggleBookmark}
                className={isBookmarked ? "bg-primary text-primary-foreground" : "border-border"}
              >
                <Bookmark className={`w-4 h-4 mr-2 ${isBookmarked ? "fill-primary-foreground" : ""}`} />
                {isBookmarked ? "북마크됨" : "북마크"}
              </Button>
              <span className="text-sm text-muted-foreground">
                {selectedReport.bookmarks + (isBookmarked ? 1 : 0)}명이 저장함
              </span>
            </div>

            {/* Comments Section */}
            <section className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-foreground mb-6 flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                댓글 {selectedReport.comments.length}개
              </h2>

              {/* Comment Form */}
              <form onSubmit={handleSubmitComment} className="mb-6">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                    <span className="text-sm font-medium text-muted-foreground">
                      {user?.username?.[0] || "U"}
                    </span>
                  </div>
                  <div className="flex-1">
                    <Textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="이 독후감에 대한 생각을 나눠주세요..."
                      className="bg-secondary/30 border-border resize-none mb-2"
                      rows={3}
                    />
                    <div className="flex justify-end">
                      <Button 
                        type="submit" 
                        size="sm"
                        disabled={!comment.trim()}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        <Send className="w-4 h-4 mr-1" />
                        댓글 작성
                      </Button>
                    </div>
                  </div>
                </div>
              </form>

              {/* Comments List */}
              <div className="space-y-6">
                {selectedReport.comments.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    아직 댓글이 없습니다. 첫 댓글을 남겨보세요!
                  </div>
                ) : (
                  selectedReport.comments.map((commentItem) => (
                    <div key={commentItem.id} className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                        <span className="text-sm font-medium text-muted-foreground">
                          {commentItem.username[0]}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground text-sm">
                            @{commentItem.username}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {commentItem.createdAt}
                          </span>
                        </div>
                        <p className="text-foreground/80 text-sm leading-relaxed">
                          {commentItem.content}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </article>

          {/* Sidebar - Related Reports */}
          <aside className="w-full lg:w-80 shrink-0">
            <div className="sticky top-24">
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-medium text-foreground mb-4 flex items-center gap-2">
                  <Brain className="w-4 h-4 text-primary" />
                  비슷한 독후감
                </h3>
                {relatedReports.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    아직 비슷한 독후감이 없습니다.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {relatedReports.map((related) => (
                      <button
                        key={related.id}
                        onClick={() => {
                          // Would update selectedReport in real app
                        }}
                        className="w-full text-left p-3 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors"
                      >
                        <div className="font-medium text-foreground text-sm mb-1">
                          {related.bookTitle}
                        </div>
                        <div className="text-xs text-muted-foreground mb-2">
                          @{related.username}
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {related.excerpt}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
