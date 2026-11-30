# supabase (DB · Edge Function)

서버 코드가 없으므로 **권한은 전부 DB가 막는다**. 브라우저에서 무엇이든 부를 수 있다고 가정하고 짠다.

## 마이그레이션 (`migrations/`)
- 파일명 `YYYYMMDDHHMMSS_이름.sql`. 이미 올린 파일은 고치지 않고 새 파일을 만든다.
- 파일 맨 위에 무엇을 왜 바꾸는지 한국어 주석.
- 표마다 RLS를 켜고, 쓰기는 열 단위로 연다: `revoke insert, update on public.X from anon, authenticated` 뒤 필요한 열만 `grant insert (a, b) …`.
- 여러 표를 건드리거나 검사가 필요한 일은 `security definer` RPC로. 반드시 `set search_path = ''`, 안에서는 `public.`·`auth.uid()`를 명시하고 호출자 권한을 직접 확인한다.
- 사용자에게 보일 수 있는 `raise exception` 문구는 한국어로 (화면에 그대로 나간다).
- 링크 공유 글·댓글은 공유 코드로 RPC(`get_post`, `get_comments`)를 통해서만 읽는다.

## 명령 (저장소 루트에서)
- 올리기: `sh scripts/db-push.sh --dry-run` → `sh scripts/db-push.sh` (`supabase/.env`의 `SUPABASE_DB_URL`)
- 조회·시험: `sh scripts/db-sql.sh 파일.sql`. 시험은 `do $$ … raise exception '결과: %', … $$;` 로 끝내 되돌린다 (실제 데이터를 바꾸지 않게).
- Edge Function: `sh scripts/fn-deploy.sh [이름]` (`SUPABASE_ACCESS_TOKEN`은 사용자가 넣는다). 유일한 함수: `functions/resolve-map-link` (구글 지도 짧은 링크 풀기, 로그인한 사람만, 구글 주소로만 따라감).
- 주간 현황: `sh scripts/stats.sh` (읽기만, `scripts/sql/stats.sql`).
- 정지 방지: `.github/workflows/keepalive.yml`이 사흘마다 `rpc/ping`.
