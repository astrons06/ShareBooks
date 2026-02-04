import { ReportFeed } from "@/components/posts/ReportFeed"
import {
  SAMPLE_REPORTS,
  SAMPLE_SUGGESTED_USERS,
} from "@/components/posts/sample-data"

export default function Home() {
  return (
    <div className="bg-background">
      <ReportFeed reports={SAMPLE_REPORTS} suggestedUsers={SAMPLE_SUGGESTED_USERS} />
    </div>
  )
}
