"use client"

import { UserPlus } from "lucide-react"

import type { SuggestedUser } from "@/components/posts/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function SuggestedUsersCard({
  users,
}: {
  users: SuggestedUser[]
}) {
  return (
    <Card className="rounded-2xl p-5">
      <h3 className="mb-4 font-medium text-foreground">추천 사용자</h3>
      <div className="space-y-4">
        {users.map((u) => (
          <div key={u.id} className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary">
                <span className="text-sm font-medium text-muted-foreground">
                  {u.username[0]}
                </span>
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {u.username}
                </p>
                <p className="line-clamp-1 text-xs text-muted-foreground">
                  {u.bio}
                </p>
                <p className="mt-0.5 text-xs text-primary">{u.match}% 유사</p>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="h-8 shrink-0 bg-transparent px-2"
              type="button"
            >
              <UserPlus className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </Card>
  )
}

