import { expect, test, type Page } from "@playwright/test";
import { shareUrl } from "../src/lib/trip-model";
import { place, trip } from "../src/lib/test-fixtures";

/*
 * 화면 흐름 스모크 테스트. 로그인하지 않은 새 브라우저에서 돈다 (실제 계정·DB를 건드리지 않음).
 * 플래너는 로그인해야 열리지만, 공유 링크(#z=)로 열면 손님으로 열려 브라우저에만 저장된다 → 그 길로 시험한다.
 */

/** 화면 스크립트 오류(잡히지 않은 예외)가 나면 실패 */
function failOnPageError(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  return () => expect(errors, `화면 오류: ${errors.join(" / ")}`).toEqual([]);
}

/** 방콕 2박 3일, 1일차에 일부러 먼 순서로 놓은 장소 3곳 (가까운 순 정리 미리보기가 나오게) */
async function sharedTripPath() {
  const t = trip([
    [
      place("p1", "09:00", { name: "왓 아룬", location: { lat: 13.7437, lng: 100.4889 } }),
      place("p2", "11:00", { name: "짜뚜짝 시장", location: { lat: 13.7999, lng: 100.5503 } }),
      place("p3", "13:00", { name: "왓 포", location: { lat: 13.7465, lng: 100.4927 } }),
    ],
    [],
    [],
  ], { title: "스모크 테스트 여행" });
  const url = await shareUrl("", t);
  return url; // "/trip/#z=…"
}

test("홈에서 검색하면 나라 페이지로 가고, 최근 정책 안내가 보인다", async ({ page }) => {
  const noErrors = failOnPageError(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "어디로 떠나시나요?" })).toBeVisible();
  await page.getByPlaceholder("예: 한국, 일본, 프랑스").fill("일본");
  await page.getByRole("button", { name: "검색" }).click();
  await page.waitForURL("**/destinations/japan/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("일본");
  await expect(page.getByText("무비자 입국").first()).toBeVisible();
  await expect(page.getByText("면세(택스프리) 쇼핑")).toBeVisible();
  noErrors();
});

test("로그인하지 않고 플래너를 열면 로그인 안내가 나온다", async ({ page }) => {
  const noErrors = failOnPageError(page);
  await page.goto("/trip/");
  await expect(page.getByRole("heading", { name: "로그인하고 내 여행을 짜 보세요" })).toBeVisible();
  noErrors();
});

test("로그인하지 않고 글쓴이 페이지를 열면 로그인 안내가 나온다", async ({ page }) => {
  const noErrors = failOnPageError(page);
  await page.goto("/board/author/?u=00000000-0000-0000-0000-000000000000");
  await expect(page.getByRole("heading", { name: "로그인하고 여행자의 동선을 둘러보세요" })).toBeVisible();
  noErrors();
});

test.describe("플래너 (공유 링크로 손님 모드)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(await sharedTripPath());
    await expect(page.getByText("스모크 테스트 여행")).toBeVisible();
    await expect(page.getByText("왓 아룬")).toBeVisible();
  });

  test("좌표로 장소 추가 → Ctrl+Z 되돌리기 → Ctrl+Shift+Z 다시 하기", async ({ page }) => {
    const noErrors = failOnPageError(page);
    const input = page.getByLabel("장소 이름 또는 구글 지도 좌표·링크");
    await input.fill("13.7500, 100.4913");
    await input.press("Enter");
    await expect(page.getByText("위치를 읽었어요")).toBeVisible();
    const name = page.getByLabel("장소 이름 (위치는 받았어요)");
    await name.fill("왕궁");
    await name.press("Enter");
    await expect(page.locator(".stop__name", { hasText: "왕궁" })).toBeVisible();

    await page.locator("body").click({ position: { x: 5, y: 5 } }); // 입력칸 밖에서 단축키
    await page.keyboard.press("Control+z");
    await expect(page.getByText("되돌렸어요")).toBeVisible();
    await expect(page.locator(".stop__name", { hasText: "왕궁" })).toHaveCount(0);
    await page.keyboard.press("Control+Shift+z");
    await expect(page.getByText("다시 했어요")).toBeVisible();
    await expect(page.locator(".stop__name", { hasText: "왕궁" })).toBeVisible();
    noErrors();
  });

  test("장소를 빼면 알림의 [되돌리기]로 되살린다", async ({ page }) => {
    const noErrors = failOnPageError(page);
    await page.getByRole("button", { name: "왓 포 삭제" }).click();
    await expect(page.locator(".stop__name", { hasText: "왓 포" })).toHaveCount(0);
    await page.locator(".toast").getByRole("button", { name: "되돌리기" }).click();
    await expect(page.locator(".stop__name", { hasText: "왓 포" })).toBeVisible();
    noErrors();
  });

  test("메모를 적으면 장소 카드에 보인다", async ({ page }) => {
    const noErrors = failOnPageError(page);
    await page.getByRole("button", { name: "메모" }).first().click();
    const memo = page.getByLabel("왓 아룬 메모");
    await memo.fill("오전에 가면 덜 붐빔");
    await page.getByRole("button", { name: "저장" }).click();
    await expect(page.getByRole("button", { name: /왓 아룬 메모 고치기/ })).toContainText("오전에 가면 덜 붐빔");
    noErrors();
  });

  test("가까운 순으로 정리는 미리보기만 하고 취소하면 그대로다", async ({ page }) => {
    const noErrors = failOnPageError(page);
    const order = () => page.locator(".tl .stop__name > span:first-child").allTextContents();
    const before = await order();
    await page.getByRole("button", { name: "가까운 순으로 정리" }).click();
    const preview = page.getByRole("region", { name: "가까운 순으로 정리 미리보기" });
    await expect(preview).toBeVisible();
    await preview.getByRole("button", { name: "취소" }).click();
    await expect(preview).toHaveCount(0);
    expect(await order()).toEqual(before);
    noErrors();
  });

  test("날짜 추가 · 체크리스트 탭 오가기", async ({ page }) => {
    const noErrors = failOnPageError(page);
    await page.getByRole("button", { name: "+ 날짜 추가" }).click();
    await expect(page.getByRole("tab", { name: /4일차/ })).toBeVisible();
    await page.getByRole("tab", { name: "체크리스트" }).click();
    await expect(page.getByText(/% /).first()).toBeVisible();
    await page.getByRole("tab", { name: "일정표" }).click();
    await expect(page.getByLabel("장소 이름 또는 구글 지도 좌표·링크")).toBeVisible();
    noErrors();
  });

  test("체크리스트: 박스로 체크, 이름을 눌러 고치면 체크가 유지된다", async ({ page }) => {
    const noErrors = failOnPageError(page);
    await page.getByRole("tab", { name: "체크리스트" }).click();
    await page.getByRole("button", { name: "준비물 추가" }).first().click();
    const add = page.getByPlaceholder(/준비물 이름/);
    for (const x of ["스모크 칫솔", "스모크 치약"]) { await add.fill(x); await add.press("Enter"); }
    await add.press("Escape");

    await page.getByLabel("스모크 칫솔 챙김").check();
    await page.getByRole("button", { name: "스모크 칫솔 이름 고치기" }).click();
    const edit = page.getByRole("textbox", { name: "스모크 칫솔 이름 고치기" });
    await expect(page.getByLabel("스모크 칫솔 챙김")).toBeChecked(); // 이름을 눌러도 체크는 그대로

    await edit.fill("스모크 치약");
    await edit.press("Enter");
    await expect(page.getByRole("alert").filter({ hasText: "이미 목록에 있어요" })).toBeVisible();

    await edit.fill("스모크 전동 칫솔");
    await edit.press("Enter");
    await expect(page.getByLabel("스모크 전동 칫솔 챙김")).toBeChecked();
    await expect(page.getByLabel("스모크 칫솔 챙김")).toHaveCount(0);
    noErrors();
  });

  test("체크리스트: 가방 추가 → 준비물 넣기 → 확인 후 가방 삭제", async ({ page }) => {
    const noErrors = failOnPageError(page);
    await page.getByRole("tab", { name: "체크리스트" }).click();

    await page.getByRole("button", { name: "가방 추가" }).click();
    await page.getByLabel("새 가방 이름").fill("캐리어");
    await page.getByLabel("새 가방 이름").press("Enter");
    await expect(page.getByText("'캐리어' 가방이 이미 있어요")).toBeVisible();
    await page.getByLabel("새 가방 이름").fill("스모크 배낭");
    await page.getByLabel("새 가방 이름").press("Enter");
    const tab = page.getByRole("tab", { name: /스모크 배낭/ });
    await expect(tab).toHaveAttribute("aria-selected", "true");

    await page.getByRole("button", { name: "준비물 추가" }).click();
    await page.getByPlaceholder(/준비물 이름/).fill("스모크 물병");
    await page.getByPlaceholder(/준비물 이름/).press("Enter");
    await expect(tab).toContainText("0/1");

    let asked = "";
    page.once("dialog", (d) => { asked = d.message(); void d.accept(); });
    await page.getByRole("button", { name: "스모크 배낭 삭제" }).click();
    expect(asked).toContain("준비물 1개");
    await expect(tab).toHaveCount(0);
    await expect(page.getByText("스모크 물병")).toHaveCount(0);
    await expect(page.getByRole("tablist", { name: "가방" }).getByRole("tab", { selected: true })).toHaveCount(1);
    noErrors();
  });
});
