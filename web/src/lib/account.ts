import { db } from "@/lib/supabase";

/** 탈퇴하면 지워지는 것 (본인 것만, DB의 account_summary) */
export interface AccountSummary {
  trips: number;
  /** 내 일정 중 다른 사람과 함께 쓰는 것 (탈퇴하면 그 사람들에게서도 사라짐) */
  shared_trips: number;
  /** 다른 사람 일정에 멤버로 들어간 것 (나만 빠짐) */
  joined_trips: number;
  posts: number;
  comments: number;
}

export async function accountSummary(): Promise<AccountSummary> {
  const { data, error } = await (await db()).rpc("account_summary");
  if (error) throw error;
  return data as AccountSummary;
}

/**
 * 회원 탈퇴: DB에서 계정과 모든 데이터를 지운 뒤(delete_my_account), 이 브라우저의 로그인 정보와 일정 사본도 지운다.
 * 계정이 이미 없으므로 서버 로그아웃 대신 이 기기에서만 로그아웃한다 (세션은 DB가 함께 지웠다).
 */
export async function deleteMyAccount(userId: string): Promise<void> {
  const supabase = await db();
  const { error } = await supabase.rpc("delete_my_account");
  if (error) throw error;
  try { localStorage.removeItem(`th-trip:${userId}`); } catch { /* 저장소를 못 쓰는 환경 */ }
  await supabase.auth.signOut({ scope: "local" }).catch(() => {});
}
