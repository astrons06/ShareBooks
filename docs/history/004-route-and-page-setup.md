# 004 - Route and page setup

날짜: 2026-02-04

## 배경
메인 페이지(헤더/푸터 포함)에서 접근 가능한 링크들이 일부 404로 이어졌고,
문서(`docs/flow.md`, `docs/PRD.md`)에 정의된 플로우 상 필요한 라우트들이 아직 생성되지 않았다.

## 변경 사항
- **라우트 추가(404 방지용 최소 UI)**:
  - `/login`
  - `/write`
  - `/posts/new` (문서/예시 경로 호환을 위한 임시 라우트)
  - `/library`
  - `/profile`
  - `/search` (헤더 검색 `q` 쿼리 지원)
  - `/about`, `/terms`, `/privacy`, `/contact` (푸터 링크 대상)

- **메인 페이지 구조 정리**
  - `app/layout.tsx`에서 이미 `Header`/`Footer`를 렌더링하고 있어,
    `app/page.tsx`에서 중복 렌더링을 제거했다.

- **테마/애니메이션 기반 준비(연관 변경)**
  - `app/globals.css`에 `tw-animate-css` import 및 v0 mockup 테마 변수 반영
  - `tw-animate-css` devDependency 추가

## 검증
- 정적 점검 기준:
  - `components/common/Header.tsx`의 `Link href="/login"`, `router.push("/search?q=...")`가 모두 존재하는 라우트로 연결됨
  - `components/common/Footer.tsx`의 `/about`, `/terms`, `/privacy`, `/contact` 라우트 생성 완료
- `pnpm lint` 통과

## 후속 작업(제안)
- 독후감 상세 라우트(`/reports/[id]` 또는 `/posts/[id]`) 설계 확정 후, `ReportCard` 클릭 동작과 연결
- `/posts/new` → `/write`로의 단일화(redirect) 여부 결정

