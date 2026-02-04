"use client"

import React from "react"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { BookOpen, Search, PenSquare, User, Library, LogOut, Menu, X } from "lucide-react"

export function Navbar() {
  const { setCurrentPage, user, setUser } = useApp()
  const [searchQuery, setSearchQuery] = useState("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setCurrentPage("search")
    }
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentPage("landing")
  }

  return (
    <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <button 
            onClick={() => setCurrentPage("home")}
            className="flex items-center gap-2 shrink-0"
          >
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground hidden sm:inline">ShareBooks</span>
          </button>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="책, 독후감, 사용자 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 bg-secondary/50 border-border h-10"
              />
            </div>
          </form>

          {/* Actions - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              onClick={() => setCurrentPage("write")}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <PenSquare className="w-4 h-4 mr-2" />
              독후감 쓰기
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-2">
                  <p className="font-medium text-foreground">{user?.username}</p>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setCurrentPage("profile")} className="cursor-pointer">
                  <User className="w-4 h-4 mr-2" />
                  프로필
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrentPage("library")} className="cursor-pointer">
                  <Library className="w-4 h-4 mr-2" />
                  개인 서재
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  로그아웃
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-4">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="책, 독후감, 사용자 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 bg-secondary/50 border-border"
                />
              </div>
            </form>
            <div className="space-y-2">
              <Button
                onClick={() => {
                  setCurrentPage("write")
                  setIsMobileMenuOpen(false)
                }}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <PenSquare className="w-4 h-4 mr-2" />
                독후감 쓰기
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setCurrentPage("library")
                  setIsMobileMenuOpen(false)
                }}
                className="w-full border-border"
              >
                <Library className="w-4 h-4 mr-2" />
                개인 서재
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setCurrentPage("profile")
                  setIsMobileMenuOpen(false)
                }}
                className="w-full border-border"
              >
                <User className="w-4 h-4 mr-2" />
                프로필
              </Button>
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="w-full text-destructive hover:text-destructive"
              >
                <LogOut className="w-4 h-4 mr-2" />
                로그아웃
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
