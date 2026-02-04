# ShareBooks PRD

## 1. Project Overview (One-liner)
ShareBooks는 독후감을 ‘콘텐츠’가 아닌 ‘사유의 기록’으로 존중하며, AI 기반 취향 분석을 통해 진정성 있는 독서 경험과 지적 교류를 연결하는 독후감 공유 커뮤니티 플랫폼이다.

### 핵심 가치 정의
- **진정성**: 단문 감상, 광고성 리뷰 배제 → 깊이 있는 글 우대
- **개인화**: 인기순이 아닌 취향 기반 노출
- **지적 신뢰**: 글의 맥락과 독자의 사고를 존중하는 UX

## 2. User Persona

### Persona A: 깊이 있는 독서가 (Primary)
| 항목 | 내용 |
|------|------|
| 이름 | 김서윤 (32세) |
| 직업 | 출판사 편집자 |
| 독서 성향 | 인문·사회·문학, 월 3~4권 |
| 디지털 사용 | Goodreads, 브런치 사용 경험 |
| Pain Points | - 피상적인 한줄 리뷰, 별점 위주의 추천에 피로감<br>- SNS형 플랫폼에서 진지한 독서 글이 묻힘<br>- “이 글을 왜 추천받았는지” 맥락이 불분명 |
| Needs | - 나와 사고 결이 비슷한 사람의 독후감<br>- 긴 글을 편안하게 쓰고 읽을 수 있는 에디터<br>- 상업성 없는 지적 커뮤니티 |

### Persona B: 평론 지향 독자 (Secondary)
| 항목 | 내용 |
|------|------|
| 이름 | 이준호 (41세) |
| 직업 | 대학 강사 |
| 독서 성향 | 철학·비평서, 재독 많음 |
| 디지털 사용 | 블로그, 학술 플랫폼 |
| Pain Points | - 자신의 글이 알고리즘에 의해 노출되지 않음<br>- 댓글이 단순 감상에 그침<br>- 체계적인 독서 기록 관리의 부재 |
| Needs | - 글의 맥락을 이해한 독자와의 상호작용<br>- 개인 서재 아카이빙 기능<br>- 신뢰도 있는 독자층 |

## 3. User Flow (End-to-End)
```
Landing
  ↓
회원가입 / 로그인 (OAuth + Email)
  ↓
AI 취향 분석 (초기 세팅)
  ↓
홈 피드 (개인화 추천 + 최신)
  ↓
독후감 작성 (블록 에디터)
  ↓
소셜 상호작용 (댓글 / 북마크 / 팔로우)
  ↓
개인 서재 관리 (기록, 태그, 재독)
```

### 핵심 기획 의도
- 초기 취향 입력 → 즉각적인 개인화 체감
- 글을 쓰는 행위가 곧 자기 서재 구축으로 연결
- 소셜은 ‘확산’이 아닌 ‘대화’를 중심으로 설계

## 4. Key Features (MVP)

### 4.1 AI 기반 추천 시스템 (Core Differentiator)
#### 기능 정의
- 유사 유저 추천
- 유사 독후감 추천
- 홈 피드 하이브리드 노출

#### 추천 로직 설계
최종 점수 = (0.6 × 벡터 유사도 점수) + (0.4 × 최신성 가중치)

#### Embedding 활용 방식
- **대상**:
  - 독후감 본문
  - 유저 취향 태그
- **모델**:
  - text-embedding-3-large
- **저장 방식**:
  - Supabase PostgreSQL + pgvector
  - vector(3072)

#### 추천 이유 노출 (Explainable AI)
“이 글은 당신이 좋아한 『사유의 깊이』 태그와 83% 유사합니다.”  
➡ 신뢰 확보 + 클릭률(CTR) 개선

### 4.2 블록 기반 독후감 에디터 (v0.dev 스타일)
#### 지원 블록
- 텍스트 (문단 / 인용)
- 책 정보 카드 (ISBN 기반)
- 키워드 태그
- 개인 메모 (비공개 블록)

#### 기획 의도
- Notion-like UX → 진입 장벽 최소화
- 긴 글 작성에 최적화된 가독성
- 모바일/PC 동일한 작성 경험

### 4.3 소셜 기능 (Low-noise 설계)
| 기능 | 설명 |
|------|------|
| 댓글 | 실시간 업데이트 (Supabase Realtime) |
| 북마크 | ‘좋아요’ 대신 저장 중심 |
| 팔로우 | 글 중심 유저 관계 |
| 알림 | 댓글/팔로우/추천 노출 |

**의도**: 도파민 유발형 인터랙션 최소화 → 체류 시간의 질 개선

### 4.4 기타 UX 기능
- 다크 모드 (딥 그린 유지)
- 읽기 모드 (책 페이지 감성)
- 글 완독률 표시
- AI 요약 미리보기 (선택)

## 5. Tech Stack & Architecture
### 전체 아키텍처
```
Next.js (App Router)
  ↓
Server Actions / API Routes
  ↓
Supabase
  ├─ Auth
  ├─ PostgreSQL + pgvector
  ├─ Realtime
  └─ Storage
  ↓
OpenAI API (Embedding / Chatbot)
```

### Supabase ERD (핵심 테이블)
- **profiles**
  - id uuid PK (auth.users)
  - username text
  - bio text
  - preferences jsonb
  - embedding vector(3072)
  - created_at timestamptz

- **books**
  - id uuid PK
  - isbn text UNIQUE
  - title text
  - author text
  - published_year int
  - embedding vector(3072)

- **reports (독후감)**
  - id uuid PK
  - user_id uuid FK -> profiles.id
  - book_id uuid FK -> books.id
  - content jsonb
  - embedding vector(3072)
  - visibility enum('public','private')
  - created_at timestamptz

- **interactions**
  - id uuid PK
  - user_id uuid
  - report_id uuid
  - type enum('comment','bookmark','follow')
  - created_at timestamptz

- **comments**
  - id uuid PK
  - report_id uuid
  - user_id uuid
  - content text
  - created_at timestamptz

## 6. Success Metrics (North Star 포함)
### North Star Metric
- 주간 독후감 완독률 (Weekly Read Completion Rate)

### 주요 KPI
| 지표 | 정의 |
|------|------|
| D7 Retention | 7일 후 재방문 |
| CTR | 추천 글 클릭률 |
| WAU/MAU | 커뮤니티 활성도 |
| Avg. Read Time | 글 소비의 질 |
| Write-to-Read Ratio | 생산/소비 균형 |