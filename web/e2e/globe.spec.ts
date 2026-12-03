import { expect, test, type Page } from "@playwright/test";

/** 첫 화면 지구본: 그리기 횟수 · 확대 연출 중 드래그 · 확대한 채로 나라 고르기 */

async function openHome(page: Page) {
  await page.goto("/");
  await page.locator("#globe .land.on").first().waitFor({ state: "attached" });
}

/** 지금 확대 배율 (d3.zoom이 svg에 저장) */
const zoomK = (page: Page) => page.evaluate(() => (document.querySelector("#globe") as unknown as { __zoom: { k: number } }).__zoom.k);

test("지구본: 한 장면에 움직임이 여러 번 와도 한 번만 그린다", async ({ page }) => {
  await openHome(page);
  const counts = await page.evaluate(async () => {
    const svg = document.querySelector("#globe") as SVGSVGElement;
    let draws = 0;
    const mo = new MutationObserver((l) => { draws += l.length; });
    const r = svg.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const fire = (type: string, x: number, target: EventTarget) =>
      target.dispatchEvent(new MouseEvent(type, { clientX: x, clientY: cy, bubbles: true, view: window, button: 0 }));
    fire("mousedown", cx, svg);
    await new Promise((res) => requestAnimationFrame(res));
    mo.observe(svg.querySelector(".grat")!, { attributes: true, attributeFilter: ["d"] });
    for (let i = 1; i <= 20; i++) fire("mousemove", cx + i * 3, window);
    await Promise.resolve();
    const sameFrame = draws;
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    fire("mouseup", cx + 60, window);
    mo.disconnect();
    return { sameFrame, afterFrame: draws };
  });
  expect(counts.sameFrame).toBe(0);
  expect(counts.afterFrame).toBe(1);
});

test("지구본: + 를 누른 직후 드래그해도 튀지 않는다", async ({ page }) => {
  await openHome(page);
  // 확대 연출(0.25초) 중에 잡아야 하므로 누르기부터 끌기까지 페이지 안에서 바로 한다.
  // 실제 브라우저처럼 pointerdown → mousedown 순서로, 움직임은 장면과 상관없이 16ms마다 보낸다
  const r = await page.evaluate(async () => {
    const svg = document.querySelector("#globe") as unknown as SVGSVGElement & { __zoom: { k: number } };
    const box = svg.getBoundingClientRect();
    const cx = box.left + box.width / 2, cy = box.top + box.height / 2;
    const xOf = (g: Element) => Number(/translate\(([-\d.]+)/.exec(g.getAttribute("transform") ?? "")?.[1] ?? NaN);
    const wait = (ms: number) => new Promise((res) => setTimeout(res, ms));
    const frame = () => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    const opts = (x: number) => ({ clientX: x, clientY: cy, bubbles: true, view: window, button: 0, pointerType: "mouse", isPrimary: true });
    // 화면 가운데에 가장 가까운 나라 이름표 하나의 경도 방향 각도 (배율로 나눠 회전만 본다).
    // 같은 이름표로 왼쪽으로 끌었다가 오른쪽으로 되돌려 재야 두 번의 측정이 같은 조건이 된다
    const probe = [...svg.querySelectorAll("g.pin")].filter((g) => g.getAttribute("display") !== "none")
      .sort((a, b) => Math.abs(xOf(a) - 400) - Math.abs(xOf(b) - 400))[0];
    const angle = () => (Math.asin(Math.max(-1, Math.min(1, (xOf(probe) - 400) / (372 * svg.__zoom.k)))) * 180) / Math.PI;
    /** 96px 끌어서 돈 각도(°) × 끝난 뒤 배율. 확대할수록 덜 돌게 되어 있으므로 배율을 곱하면 늘 같아야 한다 */
    async function drag(dir: 1 | -1, before?: () => void) {
      const a0 = angle();
      before?.();
      if (before) await wait(20);
      svg.dispatchEvent(new PointerEvent("pointerdown", opts(cx)));
      svg.dispatchEvent(new MouseEvent("mousedown", opts(cx)));
      for (let i = 1; i <= 12; i++) {
        window.dispatchEvent(new MouseEvent("mousemove", opts(cx + dir * i * 8)));
        await wait(16);
      }
      window.dispatchEvent(new MouseEvent("mouseup", opts(cx + dir * 96)));
      await frame(); // 그리기는 다음 장면에 한 번 하므로 그려진 뒤에 잰다
      await wait(300);
      return Math.abs(angle() - a0) * svg.__zoom.k;
    }
    const plain = await drag(-1);
    const afterPlus = await drag(1, () => (document.querySelector(".globe-zoom button") as HTMLButtonElement).click());
    return { plain, afterPlus };
  });
  // 예전에는 확대 연출과 손가락이 서로 위치를 덮어써서 같은 거리를 끌어도 2.5배 돌았다 (31° → 77°)
  expect(r.plain).toBeGreaterThan(10);
  expect(Math.abs(r.afterPlus - r.plain)).toBeLessThan(r.plain * 0.2);
});

test("지구본: 확대한 채로 나라를 고르면 원래 크기로 돌아가며 그 나라로 돈다", async ({ page }) => {
  await openHome(page);
  const zoomIn = page.getByRole("button", { name: "지구본 확대" });
  await zoomIn.click();
  await zoomIn.click();
  await expect.poll(() => zoomK(page)).toBeGreaterThan(2.5);
  // 처음 화면(아시아)의 반대편 나라
  await page.locator("#search-input").fill("미국");
  const pin = page.locator('#globe g.pin[aria-label="미국"]');
  await expect(pin).toHaveAttribute("display", "none");
  await page.locator(".chips .chip", { hasText: "미국" }).click();
  // 1초 뒤 나라 페이지로 넘어가므로 그 전에 확인한다
  await page.waitForTimeout(850);
  expect(await zoomK(page)).toBeLessThan(1.05);
  await expect(pin).not.toHaveAttribute("display", "none");
  await expect(page.locator("#globe .land.sel")).toHaveCount(1);
});

test("지구본: 화면 밖으로 스크롤하면 자동 회전을 쉬고, 돌아오면 다시 돈다", async ({ page }) => {
  await openHome(page);
  /** 0.5초 동안 지구본을 다시 그린 횟수 */
  const drawsIn500ms = () => page.evaluate(async () => {
    let n = 0;
    const mo = new MutationObserver((l) => { n += l.length; });
    mo.observe(document.querySelector("#globe .grat")!, { attributes: true, attributeFilter: ["d"] });
    await new Promise((res) => setTimeout(res, 500));
    mo.disconnect();
    return n;
  });
  expect(await drawsIn500ms()).toBeGreaterThan(0);
  // 첫 화면이 짧아 지구본이 밖으로 나갈 만큼 아래에 빈 공간을 둔다
  await page.addStyleTag({ content: "body{padding-bottom:3000px}" });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.locator("#globe")).not.toBeInViewport();
  await page.waitForTimeout(200);
  expect(await drawsIn500ms()).toBe(0);
  await page.locator("#globe").scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  expect(await drawsIn500ms()).toBeGreaterThan(0);
});

test("지구본: 나라에 마우스를 올리면 강조만 바뀌고 지도는 다시 그리지 않는다", async ({ page }) => {
  await openHome(page);
  const r = await page.evaluate(async () => {
    const svg = document.querySelector("#globe") as SVGSVGElement;
    // 살짝 눌렀다 떼서 자동 회전을 멈춘다
    svg.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, view: window, button: 0 }));
    window.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, view: window }));
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    let draws = 0;
    const mo = new MutationObserver((l) => { draws += l.length; });
    mo.observe(svg.querySelector(".grat")!, { attributes: true, attributeFilter: ["d"] });
    const land = svg.querySelector(".land.on")!;
    land.dispatchEvent(new MouseEvent("mouseenter"));
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    const hovered = land.classList.contains("hover");
    land.dispatchEvent(new MouseEvent("mouseleave"));
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    mo.disconnect();
    return { draws, hovered, cleared: !land.classList.contains("hover") };
  });
  expect(r).toEqual({ draws: 0, hovered: true, cleared: true });
});
