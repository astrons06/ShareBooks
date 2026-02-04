"use client"

import { Card } from "@/components/ui/card"

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-foreground">프로필</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        사용자 소개/취향 태그/팔로우 및 작성 글 목록이 들어갈 페이지입니다.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Card className="rounded-2xl p-5">
          <p className="text-sm text-muted-foreground">취향 태그</p>
          <p className="mt-2 text-sm text-foreground">철학 · 소설 · 심리학</p>
        </Card>
        <Card className="rounded-2xl p-5">
          <p className="text-sm text-muted-foreground">자기소개</p>
          <p className="mt-2 text-sm text-foreground">
            깊이 있는 독서와 기록을 좋아합니다.
          </p>
        </Card>
      </div>
    </div>
  )
}

