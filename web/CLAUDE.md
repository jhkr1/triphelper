@AGENTS.md

# web/ (Next.js 앱)

- Next 16은 예전과 다르다: 코드 쓰기 전에 컨테이너의 `node_modules/next/dist/docs/` 해당 문서를 읽는다 (위 AGENTS.md).
- 주소에 `/triphelper`가 붙는다 (GitHub Pages): `<Link>`·router·메타데이터는 자동, 직접 만드는 주소는 `lib/site.ts`의 `SITE_URL`·`withBase()`를 쓴다.
- 정적 출력이라 서버 코드(Route Handler·Server Action·동적 렌더링)를 쓸 수 없다. 데이터는 브라우저에서 읽는다.

## 화면 관례
- 아이콘: `components/ui/Icon.tsx` (사이트 전용 그림은 `TripIcon.tsx`). 이모지는 쓰지 않는다.
- 글자가 있는 버튼에는 아이콘을 붙이지 않는다 (링크 공유·복사는 예외).
- 문구는 `useApp().t("키")` (`src/i18n/messages.ts`, 한국어만) 또는 컴포넌트 안의 한국어 문자열.
- 오류 문구는 `friendlyError(e, "기본 문구")`.
- 전역 상태는 `useSyncExternalStore` + `lib/*-store`. 일정은 `tripStore`, 로그인은 `authStore`.

## 테스트
- 단위 테스트는 `src/lib/*.test.ts` (Vitest). 순수 함수(일정 모델·합치기·되돌리기·기록·지도 링크 등)를 바꾸면 테스트도 고친다.
