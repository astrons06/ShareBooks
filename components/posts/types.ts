export type BookReport = {
  id: string
  userId: string
  username: string
  bookTitle: string
  bookAuthor: string
  bookYear: string
  excerpt: string
  tags: string[]
  similarityScore?: number
  similarityReason?: string
  createdAt: string
  bookmarks: number
}

export type SuggestedUser = {
  id: string
  username: string
  bio: string
  match: number
}

