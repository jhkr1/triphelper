# TripHelper

여행 플래너 + 나라별 여행 정보 + 여행 동선 게시판. 사용자 대상 문구는 모두 한국어 (언어 전환 없음, 한국 여권 소지자 기준).

## 지도 (폴더마다 CLAUDE.md에 그 폴더의 규칙이 있다)
- `web/` Next.js 16 (App Router, `output: "export"` 정적 사이트, trailingSlash) + React 19 + TypeScript → `web/CLAUDE.md`
  - `src/app/` 페이지: `/` 지구본, `/destinations/[slug]/` 나라, `/trip/` 플래너, `/trips/` 내 여행 목록, `/board/` 게시판, `/board/post/?c=코드` 글 보기
  - `src/components/{trip,board,destination,home,layout,help,ui}`
  - `src/lib/` 상태·DB·외부 API → `web/src/lib/CLAUDE.md` (일정 저장·동기화 불변식)
  - `src/data/` 42개국 정보·회화·관광지 → `web/src/data/CLAUDE.md` (공식 출처 규칙)
- `supabase/` DB 마이그레이션 · Edge Function → `supabase/CLAUDE.md`
- 서버 없음: 데이터는 브라우저에서 Supabase(supabase-js)로 직접. 권한은 DB(RLS·열 단위 권한·RPC)가 막는다.
- 배포: GitHub Pages https://jhkr1.github.io/triphelper/ (`.github/workflows/pages.yml`, main에 push하면 자동)

## 명령 (호스트에는 Node가 없다. Node는 Docker 컨테이너 `triphelper-dev`에서만)
- 검사: `sh scripts/check.sh` → 통과하면 `OK` 한 줄 (타입 · ESLint · 단위 테스트)
- 나라 데이터 검사: `MSYS_NO_PATHCONV=1 docker exec -w /app/web triphelper-dev npm run check:countries`
- 개발 서버 다시 켜기: `sh scripts/dev.sh [/경로/]` (http://localhost:3000, 개발 서버는 `/triphelper` 없이)
  - 파일 수정은 폴링으로 자동 반영. **새 페이지 폴더를 추가했을 때만** 다시 켠다.
  - 페이지를 지운 뒤 check.sh가 `.next/dev/types` 오류를 내면 dev.sh로 다시 켠다
- 컨테이너에서 Node 스크립트 실행: `MSYS_NO_PATHCONV=1 docker exec -w /app/web triphelper-dev node 파일.mjs` (`.ts` 데이터 파일도 바로 import 된다)
- DB: `supabase/CLAUDE.md` 참고 (db-push · db-sql · fn-deploy · stats)

## 공통 규칙
- 화면 오류 문구는 `friendlyError(e, "기본 문구")` (`web/src/lib/errors.ts`). `e instanceof Error ? e.message : …` 는 ESLint가 막는다 (DB·네트워크 영어 원문이 화면에 나가지 않게).
- 파일 하나는 400줄 이하 (빈 줄·주석 제외, ESLint `max-lines`). 이미 넘은 파일은 `web/eslint.config.mjs`의 `OVERSIZED`에 지금 크기로 묶여 있다 → 늘리지 말고 나눈다.
- 줄 끝은 LF (`.gitattributes`). 스크립트로 파일을 읽을 때도 `split(/\r?\n/)`로 안전하게.
- 게시판 글은 일정의 '사본'. 공개 범위는 public / unlisted 두 가지. 링크 공유 글·댓글은 공유 코드로 RPC(`get_post`, `get_comments`)를 통해서만 읽는다.
- 프로필: 소셜 계정 사진을 받거나 저장하지 않는다. 기본 그림은 `components/ui/UserAvatar.tsx`.
- 비밀값은 `web/.env.local`, `supabase/.env` (커밋 금지).

## 완료 기준
1. `sh scripts/check.sh` → `OK`
2. 나라 데이터를 바꿨으면 나라 데이터 검사도 통과
3. 화면을 바꿨으면 개발 서버에서 그 페이지를 열어 확인 (예: `curl -s localhost:3000/destinations/japan/`)
4. 버그를 고쳤으면 같은 종류가 다른 곳에도 있는지 찾아본다
