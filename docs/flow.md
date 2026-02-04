# 사용자 여정 및 로직 흐름 (Sequence-Diagram)
sequenceDiagram
    participant U as User
    participant FE as Next.js Frontend
    participant SA as Server Actions / API
    participant SB as Supabase DB
    participant AI as OpenAI Embedding API

    U ->> FE: Landing 접속
    U ->> FE: 로그인 (Email/OAuth)
    FE ->> SB: Supabase Auth 요청
    SB -->> FE: Auth Session 발급
    FE ->> SA: 프로필 자동 생성 요청
    SA ->> SB: profiles INSERT

    U ->> FE: 초기 취향 태그 입력
    FE ->> SA: 취향 저장 요청
    SA ->> AI: 태그 Embedding 생성
    AI -->> SA: embedding vector
    SA ->> SB: profiles.embedding UPDATE

    U ->> FE: 독후감 작성
    FE ->> SA: 독후감 저장 요청
    SA ->> AI: 독후감 본문 Embedding 생성
    AI -->> SA: embedding vector
    SA ->> SB: reports INSERT

    FE ->> SA: 추천 피드 요청
    SA ->> SB: reports + pgvector 유사도 검색
    SA -->> FE: 추천 글 + 추천 이유
    FE -->> U: 개인화 피드 노출

# 서비스 아키텍처 및 페이지 구조 (Flowchart)
---
config:
  layout: fixed
---
flowchart TB
 subgraph Frontend["Frontend"]
        A["Landing Page"]
        B["Login / OAuth"]
        C["Initial Preference Setup"]
        D["Home Feed"]
        E["Report Detail Page"]
        F["Write Page"]
  end
 subgraph Backend["Backend"]
        G["Server Actions"]
        H["Supabase Auth"]
        I["PostgreSQL + pgvector"]
        J["OpenAI Embedding API"]
  end
    A --> B
    B --> C
    C --> D & G
    D -- 추천 글 클릭 --> E
    D -- 글 작성 --> F
    F --> G
    D --> G
    G --> H & I & J & D
    I --> G
    J --> G