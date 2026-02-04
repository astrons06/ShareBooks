"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function NewPostPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-foreground">독후감 작성</h1>
        <Button asChild variant="outline" className="bg-transparent">
          <Link href="/write">/write로 이동</Link>
        </Button>
      </div>

      <Card className="rounded-2xl p-6">
        <p className="text-sm text-muted-foreground">
          문서/목업에서 흔히 쓰는 경로인 <code className="text-foreground">/posts/new</code>
          를 임시로 지원합니다. 추후 <code className="text-foreground">/write</code>로 단일화할 수 있어요.
        </p>
        <div className="mt-4">
          <Button asChild>
            <Link href="/write">작성 화면 열기</Link>
          </Button>
        </div>
      </Card>
    </div>
  )
}

