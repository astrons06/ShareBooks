"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-foreground">문의하기</h1>
        <Button asChild variant="outline" className="bg-transparent">
          <Link href="/">홈</Link>
        </Button>
      </div>

      <Card className="rounded-2xl p-6">
        <p className="text-sm text-muted-foreground">
          MVP 단계에서는 폼 제출이 동작하지 않습니다. (추후 이메일/티켓 연동 예정)
        </p>

        <div className="mt-6 grid gap-4">
          <div>
            <label className="text-sm font-medium text-foreground">이메일</label>
            <Input className="mt-2" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">내용</label>
            <Textarea className="mt-2 min-h-32" placeholder="문의 내용을 적어주세요." />
          </div>
          <div className="flex gap-2">
            <Button type="button">보내기</Button>
            <Button type="button" variant="outline" className="bg-transparent">
              임시 저장
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

