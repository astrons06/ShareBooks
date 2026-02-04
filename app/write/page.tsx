"use client"

import Link from "next/link"
import { PenLine } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function WritePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-foreground">독후감 작성</h1>
        <Button asChild variant="outline" className="bg-transparent">
          <Link href="/posts/new">v0 경로로 열기</Link>
        </Button>
      </div>

      <Card className="rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <PenLine className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">
              에디터는 아직 연결 전입니다. MVP에서는 블록 에디터/저장/임베딩 생성까지
              이어집니다.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="button">새 글 시작</Button>
              <Button type="button" variant="outline" className="bg-transparent">
                임시저장 불러오기
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

