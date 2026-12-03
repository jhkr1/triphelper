import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

/*
 * 회원 탈퇴 화면. 실제 계정·DB를 건드리지 않게 브라우저에 가짜 로그인 정보를 넣고,
 * Supabase로 가는 요청은 전부 여기서 가로채 가짜로 답한다 (모르는 요청은 막아서 실패시킨다).
 */
const env = (() => { try { return readFileSync(".env.local", "utf8"); } catch { return ""; } })();
const SUPABASE_URL = /NEXT_PUBLIC_SUPABASE_URL=(\S+)/.exec(env)?.[1] ?? "";
const STORAGE_KEY = `sb-${new URL(SUPABASE_URL || "https://x.supabase.co").hostname.split(".")[0]}-auth-token`;
const USER_ID = "00000000-0000-4000-8000-000000000001";

const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");

async function fakeLogin(page: Page, calls: string[]) {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const user = { id: USER_ID, aud: "authenticated", role: "authenticated", email: "", app_metadata: {}, user_metadata: {}, created_at: new Date().toISOString() };
  const session = {
    access_token: `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: USER_ID, role: "authenticated", aud: "authenticated", exp })}.sig`,
    token_type: "bearer", expires_in: 3600, expires_at: exp, refresh_token: "fake", user,
  };
  await page.addInitScript(([k, v]) => localStorage.setItem(k, v), [STORAGE_KEY, JSON.stringify(session)] as const);
  await page.route(`${SUPABASE_URL}/**`, (route) => {
    const u = new URL(route.request().url());
    calls.push(u.pathname);
    if (u.pathname === "/rest/v1/profiles") return route.fulfill({ json: { nickname: "시험 여행자", avatar_url: null } });
    if (u.pathname === "/rest/v1/rpc/account_summary") return route.fulfill({ json: { trips: 3, shared_trips: 1, joined_trips: 2, posts: 4, comments: 5 } });
    if (u.pathname === "/rest/v1/rpc/delete_my_account") return route.fulfill({ status: 204, body: "" });
    if (u.pathname.startsWith("/auth/v1/logout")) return route.fulfill({ status: 204, body: "" });
    return route.abort();
  });
}

test("로그인하지 않고 회원 탈퇴 페이지를 열면 로그인 안내가 나온다", async ({ page }) => {
  await page.goto("/account/");
  await expect(page.getByRole("heading", { name: "로그인하고 탈퇴를 진행하세요" })).toBeVisible();
});

test("회원 탈퇴: 지워질 내용을 보여 주고, '탈퇴'를 입력해야 탈퇴된다", async ({ page }) => {
  test.skip(!SUPABASE_URL, "Supabase 설정이 없으면 로그인 화면이 없다");
  const calls: string[] = [];
  await fakeLogin(page, calls);
  await page.goto("/account/");

  await expect(page.getByRole("heading", { name: "회원 탈퇴" })).toBeVisible();
  await expect(page.getByText("내 여행 일정 3개")).toBeVisible();
  await expect(page.getByText("함께 쓰는 일정 1개는 멤버들에게서도 사라져요")).toBeVisible();
  await expect(page.getByText("게시판에 올린 글 4개")).toBeVisible();

  const go = page.getByRole("button", { name: "회원 탈퇴" });
  await expect(go).toBeDisabled();
  await page.getByLabel(/탈퇴.*입력하세요/).fill("탈 퇴");
  await expect(go).toBeDisabled();
  await page.getByLabel(/탈퇴.*입력하세요/).fill("탈퇴");
  await go.click();

  await expect(page.getByRole("heading", { name: "탈퇴가 끝났어요" })).toBeVisible();
  expect(calls).toContain("/rest/v1/rpc/delete_my_account");
  expect(await page.evaluate((k) => localStorage.getItem(k), STORAGE_KEY)).toBeNull();
});
