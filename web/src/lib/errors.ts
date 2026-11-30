/**
 * 화면에 보여 줄 오류 문구.
 * - lib 함수와 DB(raise exception)가 일부러 던지는 안내는 한국어다 → 그대로 보여 준다
 * - Supabase·네트워크 오류 원문(영어, 예: "JSON object requested, multiple (or no) rows returned")은
 *   사용자에게 의미가 없으므로 fallback 문구로 바꾼다
 *
 * 화면 코드에서 `e instanceof Error ? e.message : "…"` 를 직접 쓰지 않는다 (ESLint가 막는다).
 */
export function friendlyError(e: unknown, fallback: string): string {
  const message = e && typeof e === "object" && "message" in e ? String((e as { message: unknown }).message) : "";
  return /[가-힣]/.test(message) ? message : fallback;
}
