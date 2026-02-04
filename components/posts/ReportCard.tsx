"use client"

import * as React from "react"
import { Bookmark, BookOpen, Brain } from "lucide-react"

import type { BookReport } from "@/components/posts/types"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function ReportCard({
  report,
  bookmarked,
  onToggleBookmark,
  onOpen,
}: {
  report: BookReport
  bookmarked: boolean
  onToggleBookmark: () => void
  onOpen?: () => void
}) {
  return (
    <Card
      className="rounded-2xl p-6 hover:border-primary/30 transition-colors cursor-pointer"
      onClick={onOpen}
    >
      {report.similarityScore ? (
        <div className="mb-4 flex items-center gap-2">
          <Badge variant="secondary" className="gap-1.5 bg-accent text-accent-foreground">
            <Brain className="h-3.5 w-3.5" />
            <span>{report.similarityReason ?? `${report.similarityScore}% 유사`}</span>
          </Badge>
        </div>
      ) : null}

      <div className="flex gap-4">
        <div className="flex h-24 w-16 shrink-0 items-center justify-center rounded-lg bg-muted sm:h-28 sm:w-20">
          <BookOpen className="h-8 w-8 text-muted-foreground" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              {report.bookTitle}
            </h3>
            <p className="text-sm text-muted-foreground">
              {report.bookAuthor} · {report.bookYear}
            </p>
          </div>

          <p className="mb-3 line-clamp-3 text-sm leading-relaxed text-foreground/80">
            {report.excerpt}
          </p>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {report.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="rounded text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <button
              className="text-sm text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e.stopPropagation()
              }}
              type="button"
            >
              @{report.username}
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{report.createdAt}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleBookmark()
                }}
                className={cn(
                  "rounded-full p-1.5 transition-colors",
                  bookmarked
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary",
                )}
                aria-label="북마크 토글"
              >
                <Bookmark
                  className={cn("h-4 w-4", bookmarked ? "fill-primary" : "")}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

