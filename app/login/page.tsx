"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Card className="mx-auto max-w-md rounded-2xl p-6">
        <h1 className="text-xl font-semibold text-foreground">로그인</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          아직 인증 기능이 연결되지 않았습니다. (MVP 연결 예정)
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <Button type="button" className="w-full">
            이메일로 계속하기
          </Button>
          <Button type="button" variant="outline" className="w-full bg-transparent">
            OAuth로 계속하기
          </Button>
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/" className="text-primary hover:underline">
            홈으로 돌아가기
          </Link>
        </div>
      </Card>
    </div>
  )
}

