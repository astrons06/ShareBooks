"use client"

import Link from "next/link"
import { ArrowRight, BookOpen, Brain, MessageCircle, Sparkles, Users } from "lucide-react"

import { Button } from "@/components/ui/button"

export function LandingPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/30 to-transparent" />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
              <Sparkles className="h-4 w-4" />
              <span>AI 기반 독서 커뮤니티</span>
            </div>
            <h1 className="mb-6 text-balance font-serif text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
              독후감을 사유의 기록으로 존중하며,
              <br />
              <span className="text-primary">AI가 사고 결이 맞는 독자를 연결합니다</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
              인기 순위나 좋아요 수가 아닌, 당신의 사고 방식과 유사한 독자들의 깊이 있는
              독후감을 만나보세요.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link href="/login">
                  무료로 시작하기
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-border text-lg px-8 py-6 text-foreground hover:bg-secondary"
              >
                <Link href="/login">둘러보기</Link>
              </Button>
            </div>
          </div>

          {/* AI Visual */}
          <div className="relative mt-14">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-64 w-64 animate-pulse rounded-full bg-primary/5 md:h-96 md:w-96" />
            </div>
            <div className="relative mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6 shadow-lg md:p-8">
              <div className="flex flex-col gap-6 md:flex-row">
                <div className="flex-1 space-y-4">
                  <div className="mb-2 text-sm font-medium text-muted-foreground">
                    AI 추천 독후감
                  </div>
                  {[
                    { title: "소크라테스의 변명", match: "92%" },
                    { title: "데미안", match: "87%" },
                    { title: "코스모스", match: "78%" },
                  ].map((book, i) => (
                    <div
                      // eslint-disable-next-line react/no-array-index-key
                      key={i}
                      className="flex cursor-pointer items-center gap-4 rounded-xl bg-secondary/50 p-4 transition-colors hover:bg-secondary"
                    >
                      <div className="flex h-16 w-12 items-center justify-center rounded-md bg-muted">
                        <BookOpen className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">{book.title}</div>
                        <div className="text-sm text-muted-foreground">독후감 3편</div>
                      </div>
                      <div className="font-semibold text-primary">{book.match}</div>
                    </div>
                  ))}
                </div>

                <div className="hidden items-center justify-center px-8 md:flex">
                  <div className="relative">
                    <Brain className="h-16 w-16 text-primary" />
                    <div className="absolute top-1/2 -left-8 h-px w-8 bg-border" />
                    <div className="absolute top-1/2 -right-8 h-px w-8 bg-border" />
                    <div className="absolute -top-4 left-1/2 h-4 w-px -translate-x-1/2 bg-border" />
                    <div className="absolute -bottom-4 left-1/2 h-4 w-px -translate-x-1/2 bg-border" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="mb-2 text-sm font-medium text-muted-foreground">
                    당신의 독서 취향
                  </div>
                  <div className="rounded-xl bg-accent/50 p-6">
                    <div className="mb-4 flex flex-wrap gap-2">
                      {["철학", "소설", "심리학", "과학", "역사"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      AI가 분석한 당신의 사고 패턴과 유사한 독후감을 추천합니다
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-secondary/30 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="mb-4 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
              기존 독서 플랫폼의 한계를 넘어
            </h2>
            <p className="text-lg text-muted-foreground">
              인기 위주의 콘텐츠 추천에서 벗어나, 진정한 독서의 가치를 발견하세요
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                problem: "인기순 정렬",
                solution: "사고 유사도 기반",
                description:
                  "좋아요 수가 아닌, AI가 분석한 사고 패턴의 유사도로 콘텐츠를 추천합니다",
              },
              {
                problem: "짧은 리뷰",
                solution: "깊이 있는 독후감",
                description:
                  "별점과 한 줄 평이 아닌, 사유와 성찰이 담긴 독후감을 공유합니다",
              },
              {
                problem: "도파민 중심",
                solution: "성찰 중심",
                description:
                  "무한 스크롤과 알림 없이, 천천히 깊이 읽는 독서 문화를 지향합니다",
              },
            ].map((item, i) => (
              // eslint-disable-next-line react/no-array-index-key
              <div key={i} className="rounded-2xl border border-border bg-card p-8">
                <div className="mb-4 flex items-center gap-2">
                  <span className="rounded-full bg-destructive/10 px-3 py-1 text-sm text-destructive line-through">
                    {item.problem}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                    {item.solution}
                  </span>
                </div>
                <p className="leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="mb-4 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
              AI가 연결하는 독서 경험
            </h2>
            <p className="text-lg text-muted-foreground">
              임베딩 기술로 당신의 사고 방식을 이해하고, 결이 맞는 독자를 연결합니다
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Brain,
                title: "AI 취향 분석",
                description:
                  "독후감의 문장과 표현을 분석하여 당신만의 사고 패턴을 파악합니다",
              },
              {
                icon: Users,
                title: "유사 독자 매칭",
                description:
                  "사고 결이 비슷한 독자들의 독후감을 우선적으로 추천받으세요",
              },
              {
                icon: BookOpen,
                title: "개인 서재",
                description: "읽은 책과 독후감을 정리하고, 재독 도서를 관리하세요",
              },
              {
                icon: MessageCircle,
                title: "깊이 있는 소통",
                description: "독후감에 대한 사려 깊은 댓글로 생각을 나누세요",
              },
            ].map((feature, i) => (
              // eslint-disable-next-line react/no-array-index-key
              <div
                key={i}
                className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="mb-4 text-balance font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
            사고 결이 맞는 독자를 만나보세요
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/80">
            무료로 시작하고, 당신만의 독서 여정을 기록하세요
          </p>
          <Button
            asChild
            size="lg"
            className="bg-card text-lg text-primary hover:bg-card/90 px-8 py-6"
          >
            <Link href="/login">
              지금 시작하기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

