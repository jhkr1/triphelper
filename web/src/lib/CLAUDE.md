# src/lib (상태 · DB · 외부 API)

## 로그인 · DB 접근 (`supabase.ts`)
- `authStore` / `authSettled()`: 로그인 상태. 처음엔 `"loading"`이다. 계정이 필요한 일은 `authSettled()`를 기다린 뒤 한다.
- `db()`: Supabase 클라이언트 (라이브러리를 필요할 때 받는다). `dbForAccount(id)`: 지금 세션이 그 계정일 때만 (저장 중 계정이 바뀌는 것을 막는다).
- trips에서 profiles를 붙일 때는 `profiles!trips_user_id_fkey(...)`로 지정한다 (`trip_members`도 trips↔profiles를 잇기 때문).

## 일정 저장 · 동기화 불변식 (`trip-store.ts`, `trip-sync.ts`)
- `tripStore`: 지금 일정 하나를 localStorage에 계정별 칸(`th-trip:<userId>` / `th-trip:guest`)으로 저장한다.
- `trip-sync.ts`의 모듈 변수 `userId`·`base`·`timer`는 **`startTripSync()`가 불린 뒤에만** 채워진다. 이 함수는 플래너(`TripPlanner`)만 부른다.
  - 그래서 플래너 밖(내 여행 목록 · 게시판 · 글 보기)에서 부르는 함수는 `userId`에 기대면 안 된다. 계정 확인은 `authStore.getSnapshot()`으로 직접 한다 (예: `duplicateTrip`). `loadTrip`은 플래너 안에서만 부른다.
  - `flushSave()`는 자동 저장이 꺼져 있으면 아무것도 하지 않는다 (어디서 불러도 안전).
- 저장은 "마지막으로 맞춘 뒤(`base`) 아무도 안 고쳤을 때만" (`updated_at` 비교). 그사이 누가 저장했으면 `mergeTrips`(장소 단위 3방향 병합) 후 다시.
- DB(jsonb)는 항목 순서를 바꾼다: 일정 내용 비교는 `stableJson()` (`trip-merge.ts`).
- 멤버의 준비물은 `trip_checklists`(본인만 읽음)에 따로, 보기 권한 멤버는 일정을 저장하지 않는다.

## 테스트
- `trip-sync.ts`를 고치면 `trip-sync.test.ts`를 함께 고치고 돌린다. 가짜 Supabase(`test-supabase.ts`)가 메모리 표·로그인·권한(주인·멤버만 일정을 봄)을 흉내 낸다.
  - 모듈 상태가 섞이지 않게 테스트마다 `vi.resetModules()` 후 다시 불러오고, 가짜 DB는 `reset()`한다 (vi.mock 모듈은 resetModules 뒤에도 남는다).
  - 가짜 DB에 없는 질의(새 표·새 메서드)를 쓰게 되면 `test-supabase.ts`에 그만큼 더한다.
- 버그를 고치면 그 버그를 다시 만드는 테스트를 먼저 넣는다 (예: "자동 저장을 켜지 않은 채 복제").

## 오류
- lib 함수는 화면에 보여도 되는 안내만 한국어로 던진다 (`throw new Error(message(error))` 처럼 DB 오류를 한국어로 바꾼 뒤). DB 오류를 그대로 던지는 함수도 있으니, 화면에서는 항상 `friendlyError(e, "기본 문구")` (`errors.ts`)로 거른다.
- DB의 `raise exception` 문구(예: "일정은 100개까지…")는 한국어라 그대로 보인다.

## 외부 API
- 환율 `exchange.ts` (현지 통화 → KRW), 날씨 `weather.ts` (Open-Meteo, 도시 영어 이름으로 검색), 장소 `places.ts` (Nominatim · 위키백과), 사진 `photos.ts` (위키백과 · 공용). 모두 키 없이 브라우저에서 부른다.
