"use client"

import { Brain } from "lucide-react"

import { Card } from "@/components/ui/card"

export function WelcomeBanner({ username }: { username?: string }) {
  return (
    <Card className="rounded-2xl border-0 bg-gradient-to-r from-primary/10 to-accent p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/20">
          <Brain className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="mb-1 font-semibold text-foreground">
            안녕하세요, {username ?? "독서가"}님!
          </h2>
          <p className="text-sm text-muted-foreground">
            AI가 분석한 당신의 취향과 유사한 독후감을 추천합니다. 독후감을 더 많이 작성할수록 추천이 정확해져요.
          </p>
        </div>
      </div>
    </Card>
  )
}

