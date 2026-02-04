import type { BookReport, SuggestedUser } from "@/components/posts/types"

export const SAMPLE_REPORTS: BookReport[] = [
  {
    id: "1",
    userId: "user1",
    username: "김철학",
    bookTitle: "소크라테스의 변명",
    bookAuthor: "플라톤",
    bookYear: "기원전 399년",
    excerpt:
      '소크라테스의 변명을 읽으며 진정한 지혜란 무엇인지 깊이 생각하게 되었다. 소크라테스는 "너 자신을 알라"는 델포이 신탁의 의미를 평생 탐구했다...',
    tags: ["철학", "고전", "그리스철학"],
    similarityScore: 92,
    similarityReason: "철학 태그와 92% 유사합니다",
    createdAt: "2024-01-15",
    bookmarks: 23,
  },
  {
    id: "2",
    userId: "user2",
    username: "문학소녀",
    bookTitle: "데미안",
    bookAuthor: "헤르만 헤세",
    bookYear: "1919",
    excerpt:
      '"새는 알에서 나오려고 투쟁한다. 알은 세계이다. 태어나려는 자는 하나의 세계를 깨뜨려야 한다." 데미안을 세 번째 읽었다...',
    tags: ["소설", "성장소설", "심리학"],
    similarityScore: 87,
    similarityReason: "소설, 심리학 태그와 87% 유사합니다",
    createdAt: "2024-01-14",
    bookmarks: 45,
  },
  {
    id: "3",
    userId: "user3",
    username: "과학탐험가",
    bookTitle: "코스모스",
    bookAuthor: "칼 세이건",
    bookYear: "1980",
    excerpt:
      '"우주는 지금도, 앞으로도, 영원히 존재할 것이다." 코스모스는 단순한 과학 서적이 아니다. 이것은 인류에 대한 사랑의 편지이며...',
    tags: ["과학", "천문학", "에세이"],
    similarityScore: 78,
    similarityReason: "과학, 에세이 태그와 78% 유사합니다",
    createdAt: "2024-01-13",
    bookmarks: 67,
  },
]

export const SAMPLE_SUGGESTED_USERS: SuggestedUser[] = [
  { id: "u1", username: "철학산책자", bio: "니체와 하이데거를 사랑합니다", match: 89 },
  { id: "u2", username: "소설읽는밤", bio: "한국 현대소설 탐구 중", match: 85 },
  { id: "u3", username: "과학소년", bio: "우주와 양자역학에 관심", match: 78 },
]

