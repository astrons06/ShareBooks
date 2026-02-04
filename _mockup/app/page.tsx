"use client"

import { AppProvider, useApp } from "@/lib/app-context"
import { LandingPage } from "@/components/landing-page"
import { LoginPage } from "@/components/login-page"
import { PreferencesPage } from "@/components/preferences-page"
import { HomeFeed } from "@/components/home-feed"
import { WriteReportPage } from "@/components/write-report-page"
import { ReportDetailPage } from "@/components/report-detail-page"
import { LibraryPage } from "@/components/library-page"
import { ProfilePage } from "@/components/profile-page"
import { SearchPage } from "@/components/search-page"

function AppContent() {
  const { currentPage } = useApp()

  switch (currentPage) {
    case "landing":
      return <LandingPage />
    case "login":
      return <LoginPage />
    case "preferences":
      return <PreferencesPage />
    case "home":
      return <HomeFeed />
    case "write":
      return <WriteReportPage />
    case "report":
      return <ReportDetailPage />
    case "library":
      return <LibraryPage />
    case "profile":
      return <ProfilePage />
    case "search":
      return <SearchPage />
    default:
      return <LandingPage />
  }
}

export default function Page() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
