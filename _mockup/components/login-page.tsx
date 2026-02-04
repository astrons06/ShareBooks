"use client"

import React from "react"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BookOpen, Mail, Lock, ArrowLeft } from "lucide-react"

export function LoginPage() {
  const { setCurrentPage, setUser } = useApp()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate authentication
    setUser({
      id: "user-new",
      email,
      username: username || email.split("@")[0],
      bio: "",
      preferences: [],
      following: [],
      followers: [],
      createdAt: new Date().toISOString()
    })
    setCurrentPage("preferences")
  }

  const handleOAuth = (provider: string) => {
    // Simulate OAuth login
    setUser({
      id: `user-${provider}`,
      email: `user@${provider}.com`,
      username: `${provider}사용자`,
      bio: "",
      preferences: [],
      following: [],
      followers: [],
      createdAt: new Date().toISOString()
    })
    setCurrentPage("preferences")
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex flex-1 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80" />
        <div className="relative z-10 flex flex-col justify-center px-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-xl bg-primary-foreground/20 flex items-center justify-center backdrop-blur-sm">
              <BookOpen className="w-8 h-8 text-primary-foreground" />
            </div>
            <span className="text-3xl font-semibold text-primary-foreground">ShareBooks</span>
          </div>
          <h1 className="font-serif text-4xl font-bold text-primary-foreground leading-tight mb-6 text-balance">
            깊이 있는 독서의 여정을<br />
            함께 시작하세요
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-md leading-relaxed">
            AI가 분석한 당신의 사고 패턴으로, 결이 맞는 독자들의 독후감을 추천받으세요.
          </p>
          
          {/* Decorative Elements */}
          <div className="absolute bottom-12 left-12 right-12">
            <div className="flex items-center gap-4 text-primary-foreground/60 text-sm">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i}
                    className="w-8 h-8 rounded-full bg-primary-foreground/20 border-2 border-primary flex items-center justify-center text-xs font-medium text-primary-foreground"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span>5,000명 이상의 독서가가 함께합니다</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Auth Form */}
      <div className="flex-1 flex flex-col">
        <div className="p-6">
          <Button 
            variant="ghost" 
            onClick={() => setCurrentPage("landing")}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            돌아가기
          </Button>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 pb-12">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold text-foreground">ShareBooks</span>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                {isLogin ? "로그인" : "회원가입"}
              </h2>
              <p className="text-muted-foreground">
                {isLogin ? "계정에 로그인하여 독후감을 탐색하세요" : "새 계정을 만들고 독서 여정을 시작하세요"}
              </p>
            </div>

            {/* OAuth Buttons */}
            <div className="space-y-3 mb-6">
              <Button 
                variant="outline" 
                className="w-full h-12 border-border hover:bg-secondary bg-transparent"
                onClick={() => handleOAuth("google")}
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                (임시) Google로 계속하기
              </Button>
              <Button 
                variant="outline" 
                className="w-full h-12 border-border hover:bg-secondary bg-[#FEE500] hover:bg-[#FEE500]/90 text-[#3C1E1E] border-[#FEE500]"
                onClick={() => handleOAuth("kakao")}
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="#3C1E1E">
                  <path d="M12 3C6.477 3 2 6.463 2 10.691c0 2.727 1.8 5.127 4.5 6.482-.2.7-.7 2.527-.8 2.927-.1.5.2.5.4.4.2-.1 2.8-1.9 4-2.7.6.1 1.2.1 1.9.1 5.523 0 10-3.463 10-7.709S17.523 3 12 3z"/>
                </svg>
                (임시) 카카오로 계속하기
              </Button>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-background text-muted-foreground">또는</span>
              </div>
            </div>

            {/* Email Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-foreground">사용자명</Label>
                  <div className="relative">
                    <Input
                      id="username"
                      type="text"
                      placeholder="독서가_홍길동"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="h-12 pl-4 bg-secondary/50 border-border"
                    />
                  </div>
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">이메일</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 pl-11 bg-secondary/50 border-border"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">비밀번호</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 pl-11 bg-secondary/50 border-border"
                    required
                  />
                </div>
              </div>

              {isLogin && (
                <div className="flex justify-end">
                  <button type="button" className="text-sm text-primary hover:underline">
                    비밀번호를 잊으셨나요?
                  </button>
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isLogin ? "로그인" : "가입하기"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {isLogin ? "계정이 없으신가요?" : "이미 계정이 있으신가요?"}{" "}
              <button 
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary font-medium hover:underline"
              >
                {isLogin ? "회원가입" : "로그인"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
