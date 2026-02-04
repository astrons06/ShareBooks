"use client"

import { Card } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-foreground">서비스 소개</h1>
      <Card className="mt-6 rounded-2xl p-6">
        <p className="text-sm text-muted-foreground">
          ShareBooks는 독후감을 ‘콘텐츠’가 아닌 ‘사유의 기록’으로 존중하고,
          AI 기반 취향 분석으로 깊이 있는 독서 경험과 지적 교류를 연결합니다.
        </p>
      </Card>
    </div>
  )
}

