"use client"

import { Card } from "@/components/ui/card"

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-foreground">개인정보처리방침</h1>
      <Card className="mt-6 rounded-2xl p-6">
        <p className="text-sm text-muted-foreground">
          개인정보처리방침 페이지(초안)는 추후 추가됩니다. 현재는 라우트 404 방지용
          placeholder입니다.
        </p>
      </Card>
    </div>
  )
}

