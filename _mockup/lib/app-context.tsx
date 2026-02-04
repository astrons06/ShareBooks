"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface User {
  id: string
  email: string
  username: string
  bio: string
  preferences: string[]
  following: string[]
  followers: string[]
  createdAt: string
}

export interface BookReport {
  id: string
  userId: string
  username: string
  bookTitle: string
  bookAuthor: string
  bookYear: string
  bookCover?: string
  content: string
  excerpt: string
  tags: string[]
  visibility: "public" | "private"
  similarityScore?: number
  similarityReason?: string
  createdAt: string
  comments: Comment[]
  bookmarks: number
}

export interface Comment {
  id: string
  userId: string
  username: string
  content: string
  createdAt: string
}

interface AppContextType {
  user: User | null
  setUser: (user: User | null) => void
  currentPage: string
  setCurrentPage: (page: string) => void
  reports: BookReport[]
  setReports: (reports: BookReport[]) => void
  bookmarks: string[]
  setBookmarks: (bookmarks: string[]) => void
  selectedReport: BookReport | null
  setSelectedReport: (report: BookReport | null) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

// Sample data for demonstration
const sampleReports: BookReport[] = [
  {
    id: "1",
    userId: "user1",
    username: "김철학",
    bookTitle: "소크라테스의 변명",
    bookAuthor: "플라톤",
    bookYear: "기원전 399년",
    content: `소크라테스의 변명을 읽으며 진정한 지혜란 무엇인지 깊이 생각하게 되었다. 

소크라테스는 "너 자신을 알라"는 델포이 신탁의 의미를 평생 탐구했다. 그가 도달한 결론은 역설적이게도 "나는 내가 모른다는 것을 안다"는 것이었다.

> "검토되지 않은 삶은 살 가치가 없다"

이 문장이 가장 마음에 남는다. 우리는 일상에서 얼마나 자주 스스로를 검토하는가? 바쁜 현대사회에서 멈추어 생각하는 시간을 갖는 것이 얼마나 어려운지...

철학적 대화의 방법, 즉 산파술은 오늘날에도 유효하다. 질문을 통해 상대방 스스로 진리를 발견하게 하는 것. 이것이야말로 진정한 교육이 아닐까.`,
    excerpt: "소크라테스의 변명을 읽으며 진정한 지혜란 무엇인지 깊이 생각하게 되었다. 소크라테스는 \"너 자신을 알라\"는 델포이 신탁의 의미를 평생 탐구했다...",
    tags: ["철학", "고전", "그리스철학"],
    visibility: "public",
    similarityScore: 92,
    similarityReason: "철학 태그와 92% 유사합니다",
    createdAt: "2024-01-15",
    comments: [
      { id: "c1", userId: "user2", username: "독서인", content: "정말 깊이 있는 해석이네요. 저도 이 책을 다시 읽어보고 싶어졌습니다.", createdAt: "2024-01-16" }
    ],
    bookmarks: 23
  },
  {
    id: "2",
    userId: "user2",
    username: "문학소녀",
    bookTitle: "데미안",
    bookAuthor: "헤르만 헤세",
    bookYear: "1919",
    content: `"새는 알에서 나오려고 투쟁한다. 알은 세계이다. 태어나려는 자는 하나의 세계를 깨뜨려야 한다."

데미안을 세 번째 읽었다. 읽을 때마다 다른 문장이 마음에 닿는다. 스무 살에는 자아 찾기에 대한 갈망이었고, 서른에는 선과 악의 경계에 대한 질문이었다.

이번에는 '운명을 사랑하라(Amor Fati)'는 메시지가 깊이 와닿았다. 싱클레어가 자신의 어두운 면을 받아들이고 통합하는 과정...

우리 모두에게는 데미안이 필요하다. 내면의 목소리에 귀 기울이게 해주는 존재. 하지만 결국 그 데미안은 자기 자신 안에 있다는 것을 깨닫는 순간이 온다.`,
    excerpt: "\"새는 알에서 나오려고 투쟁한다. 알은 세계이다. 태어나려는 자는 하나의 세계를 깨뜨려야 한다.\" 데미안을 세 번째 읽었다...",
    tags: ["소설", "성장소설", "심리학"],
    visibility: "public",
    similarityScore: 87,
    similarityReason: "소설, 심리학 태그와 87% 유사합니다",
    createdAt: "2024-01-14",
    comments: [],
    bookmarks: 45
  },
  {
    id: "3",
    userId: "user3",
    username: "과학탐험가",
    bookTitle: "코스모스",
    bookAuthor: "칼 세이건",
    bookYear: "1980",
    content: `"우주는 지금도, 앞으로도, 영원히 존재할 것이다. 우주를 이해하려는 우리의 겸손한 시도는 우리를 이 광활한 우주에서 단순히 살아가는 것이 아니라 그 일부가 되게 한다."

코스모스는 단순한 과학 서적이 아니다. 이것은 인류에 대한 사랑의 편지이며, 우주에 대한 경외심의 표현이다.

칼 세이건은 복잡한 과학적 개념을 시적으로 표현하는 능력이 탁월했다. 그의 글을 읽다 보면 자연스럽게 밤하늘을 올려다보게 된다.

"우리는 별의 먼지로 만들어졌다"

이 문장 하나가 주는 감동. 우리 몸을 이루는 원자들이 수십억 년 전 별의 중심에서 만들어졌다는 사실. 과학이 이토록 아름다울 수 있다니.`,
    excerpt: "\"우주는 지금도, 앞으로도, 영원히 존재할 것이다.\" 코스모스는 단순한 과학 서적이 아니다. 이것은 인류에 대한 사랑의 편지이며...",
    tags: ["과학", "천문학", "에세이"],
    visibility: "public",
    similarityScore: 78,
    similarityReason: "과학, 에세이 태그와 78% 유사합니다",
    createdAt: "2024-01-13",
    comments: [
      { id: "c2", userId: "user1", username: "김철학", content: "과학과 철학의 경계를 넘나드는 아름다운 글이네요.", createdAt: "2024-01-14" }
    ],
    bookmarks: 67
  },
  {
    id: "4",
    userId: "user4",
    username: "마음치유사",
    bookTitle: "어떻게 살 것인가",
    bookAuthor: "유시민",
    bookYear: "2019",
    content: `자기계발서에 지쳐있던 시기에 이 책을 만났다. 유시민 작가는 뻔한 조언 대신 자신의 인생 경험을 솔직하게 나누어 준다.

"정답은 없다. 다만 더 나은 질문이 있을 뿐이다."

이 책에서 배운 것은 삶의 방법론이 아니라 삶에 대한 태도였다. 실패를 두려워하지 않는 것, 하지만 실패로부터 배우는 것.

특히 '독서'에 대한 장이 인상 깊었다. 책을 많이 읽는 것보다 깊이 읽는 것의 중요성. 그리고 읽은 것을 자기 언어로 소화하는 과정.

이 독후감을 쓰는 것도 그 연습의 일환이다.`,
    excerpt: "자기계발서에 지쳐있던 시기에 이 책을 만났다. 유시민 작가는 뻔한 조언 대신 자신의 인생 경험을 솔직하게 나누어 준다...",
    tags: ["자기계발", "에세이", "인문학"],
    visibility: "public",
    similarityScore: 74,
    similarityReason: "자기계발, 에세이 태그와 74% 유사합니다",
    createdAt: "2024-01-12",
    comments: [],
    bookmarks: 32
  },
  {
    id: "5",
    userId: "user5",
    username: "역사탐구자",
    bookTitle: "사피엔스",
    bookAuthor: "유발 하라리",
    bookYear: "2014",
    content: `역사책을 좋아하지만 사피엔스는 다른 차원의 책이었다. 유발 하라리는 인류 역사 전체를 하나의 거대한 서사로 풀어낸다.

"허구를 믿는 능력이 호모 사피엔스를 지구의 지배자로 만들었다."

이 통찰이 가장 인상 깊었다. 국가, 돈, 종교... 이 모든 것이 결국 공유된 허구라는 것. 하지만 그 허구가 협력을 가능하게 했다.

농업혁명이 '역사상 최대의 사기'라는 주장도 흥미로웠다. 수렵채집인의 삶이 농부의 삶보다 더 여유로웠다니.

이 책을 읽고 나면 당연하게 여겼던 것들에 의문을 품게 된다. 불편하지만 필요한 불편함이다.`,
    excerpt: "역사책을 좋아하지만 사피엔스는 다른 차원의 책이었다. 유발 하라리는 인류 역사 전체를 하나의 거대한 서사로 풀어낸다...",
    tags: ["역사", "인류학", "과학"],
    visibility: "public",
    similarityScore: 81,
    similarityReason: "역사, 과학 태그와 81% 유사합니다",
    createdAt: "2024-01-11",
    comments: [
      { id: "c3", userId: "user2", username: "문학소녀", content: "사피엔스 다음에 호모데우스도 추천드려요!", createdAt: "2024-01-12" }
    ],
    bookmarks: 89
  }
]

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [currentPage, setCurrentPage] = useState("landing")
  const [reports, setReports] = useState<BookReport[]>(sampleReports)
  const [bookmarks, setBookmarks] = useState<string[]>([])
  const [selectedReport, setSelectedReport] = useState<BookReport | null>(null)

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      currentPage,
      setCurrentPage,
      reports,
      setReports,
      bookmarks,
      setBookmarks,
      selectedReport,
      setSelectedReport
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
