"use client"

import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { BookOpen, Brain, Users, Sparkles, ArrowRight, MessageCircle } from "lucide-react"

export function LandingPage() {
  const { setCurrentPage } = useApp()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">ShareBooks</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">서비스 소개</a>
            <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">이용 방법</a>
            <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">사용자 후기</a>
          </nav>
          <Button 
            onClick={() => setCurrentPage("login")}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            시작하기
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/30 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>AI 기반 독서 커뮤니티</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance mb-6">
              독후감을 사유의 기록으로 존중하며,<br />
              <span className="text-primary">AI가 사고 결이 맞는 독자를 연결합니다</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto text-pretty">
              인기 순위나 좋아요 수가 아닌, 당신의 사고 방식과 유사한 독자들의 깊이 있는 독후감을 만나보세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => setCurrentPage("login")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6"
              >
                무료로 시작하기
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => setCurrentPage("login")}
                className="text-lg px-8 py-6 border-border text-foreground hover:bg-secondary"
              >
                둘러보기
              </Button>
            </div>
          </div>

          {/* AI Animation Visual */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 md:w-96 md:h-96 rounded-full bg-primary/5 animate-pulse" />
            </div>
            <div className="relative bg-card border border-border rounded-2xl shadow-lg max-w-4xl mx-auto p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Book Cards */}
                <div className="flex-1 space-y-4">
                  <div className="text-sm font-medium text-muted-foreground mb-2">AI 추천 독후감</div>
                  {[
                    { title: "소크라테스의 변명", match: "92%" },
                    { title: "데미안", match: "87%" },
                    { title: "코스모스", match: "78%" }
                  ].map((book, i) => (
                    <div 
                      key={i}
                      className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors cursor-pointer"
                    >
                      <div className="w-12 h-16 bg-muted rounded-md flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">{book.title}</div>
                        <div className="text-sm text-muted-foreground">독후감 3편</div>
                      </div>
                      <div className="text-primary font-semibold">{book.match}</div>
                    </div>
                  ))}
                </div>
                {/* Connection Lines Visual */}
                <div className="hidden md:flex items-center justify-center px-8">
                  <div className="relative">
                    <Brain className="w-16 h-16 text-primary" />
                    <div className="absolute top-1/2 -left-8 w-8 h-px bg-border" />
                    <div className="absolute top-1/2 -right-8 w-8 h-px bg-border" />
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-px h-4 bg-border" />
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-px h-4 bg-border" />
                  </div>
                </div>
                {/* User Profile */}
                <div className="flex-1">
                  <div className="text-sm font-medium text-muted-foreground mb-2">당신의 독서 취향</div>
                  <div className="bg-accent/50 rounded-xl p-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {["철학", "소설", "심리학", "과학", "역사"].map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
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
      <section className="py-20 bg-secondary/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              기존 독서 플랫폼의 한계를 넘어
            </h2>
            <p className="text-muted-foreground text-lg">
              인기 위주의 콘텐츠 추천에서 벗어나, 진정한 독서의 가치를 발견하세요
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                problem: "인기순 정렬",
                solution: "사고 유사도 기반",
                description: "좋아요 수가 아닌, AI가 분석한 사고 패턴의 유사도로 콘텐츠를 추천합니다"
              },
              {
                problem: "짧은 리뷰",
                solution: "깊이 있는 독후감",
                description: "별점과 한 줄 평이 아닌, 사유와 성찰이 담긴 독후감을 공유합니다"
              },
              {
                problem: "도파민 중심",
                solution: "성찰 중심",
                description: "무한 스크롤과 알림 없이, 천천히 깊이 읽는 독서 문화를 지향합니다"
              }
            ].map((item, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-destructive/10 text-destructive text-sm rounded-full line-through">
                    {item.problem}
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                    {item.solution}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              AI가 연결하는 독서 경험
            </h2>
            <p className="text-muted-foreground text-lg">
              임베딩 기술로 당신의 사고 방식을 이해하고, 결이 맞는 독자를 연결합니다
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Brain,
                title: "AI 취향 분석",
                description: "독후감의 문장과 표현을 분석하여 당신만의 사고 패턴을 파악합니다"
              },
              {
                icon: Users,
                title: "유사 독자 매칭",
                description: "사고 결이 비슷한 독자들의 독후감을 우선적으로 추천받으세요"
              },
              {
                icon: BookOpen,
                title: "개인 서재",
                description: "읽은 책과 독후감을 정리하고, 재독 도서를 관리하세요"
              },
              {
                icon: MessageCircle,
                title: "깊이 있는 소통",
                description: "독후감에 대한 사려 깊은 댓글로 생각을 나누세요"
              }
            ].map((feature, i) => (
              <div 
                key={i}
                className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-secondary/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              이용 방법
            </h2>
            <p className="text-muted-foreground text-lg">
              간단한 3단계로 시작하세요
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "취향 설정",
                description: "관심 있는 독서 분야를 선택하면 AI가 초기 프로필을 생성합니다"
              },
              {
                step: "02",
                title: "독후감 작성",
                description: "읽은 책에 대한 생각을 자유롭게 기록하세요. 블록 에디터로 편하게 작성할 수 있습니다"
              },
              {
                step: "03",
                title: "추천 받기",
                description: "작성한 독후감이 많아질수록 AI의 추천이 더 정확해집니다"
              }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-serif font-bold text-primary/10 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 right-0 translate-x-1/2">
                    <ArrowRight className="w-6 h-6 text-border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              사용자 후기
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "인기 순위에서 벗어나 진정으로 제 취향에 맞는 독후감을 발견할 수 있어서 좋습니다. 매일 아침 커피와 함께 읽는 것이 일과가 되었어요.",
                name: "김서연",
                role: "인문학 전공 대학원생"
              },
              {
                quote: "독후감을 쓰면서 스스로 책을 더 깊이 이해하게 되었고, 비슷한 관점을 가진 분들의 글에서 새로운 통찰을 얻습니다.",
                name: "이준혁",
                role: "스타트업 창업가"
              },
              {
                quote: "좋아요 버튼 없이 순수하게 글의 내용으로만 소통하는 문화가 정말 좋습니다. 진짜 독서 커뮤니티다운 플랫폼이에요.",
                name: "박지현",
                role: "프리랜서 작가"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-8">
                <p className="font-serif text-foreground leading-relaxed mb-6 text-pretty">
                  {`"${testimonial.quote}"`}
                </p>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4 text-balance">
            사고 결이 맞는 독자를 만나보세요
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            무료로 시작하고, 당신만의 독서 여정을 기록하세요
          </p>
          <Button 
            size="lg"
            onClick={() => setCurrentPage("login")}
            className="bg-card text-primary hover:bg-card/90 text-lg px-8 py-6"
          >
            지금 시작하기
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">ShareBooks</span>
            </div>
            <nav className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">서비스 소개</a>
              <a href="#" className="hover:text-foreground transition-colors">이용약관</a>
              <a href="#" className="hover:text-foreground transition-colors">개인정보처리방침</a>
              <a href="#" className="hover:text-foreground transition-colors">문의하기</a>
            </nav>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2024 ShareBooks. 모든 권리 보유.
          </div>
        </div>
      </footer>
    </div>
  )
}
