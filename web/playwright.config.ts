import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

/** 컨테이너(Alpine)의 Chromium. 없는 환경(일반 PC 등)에서는 Playwright가 받은 브라우저를 쓴다 (npx playwright install) */
const chromium = process.env.CHROMIUM_PATH ?? (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);

/**
 * 화면 흐름 스모크 테스트 (e2e/). 실행: sh scripts/e2e.sh (저장소 루트)
 * - 개발 서버(http://localhost:3000)가 켜져 있어야 한다 (sh scripts/dev.sh)
 * - 브라우저는 컨테이너에 설치한 Alpine Chromium (Playwright가 받는 브라우저는 Alpine에서 돌지 않는다)
 * - 로그인하지 않은 새 브라우저에서 돈다 → 실제 계정의 일정·DB를 건드리지 않는다
 */
export default defineConfig({
  testDir: "e2e",
  timeout: 90_000,
  expect: { timeout: 20_000 },
  workers: 1,
  reporter: [["list"]],
  outputDir: "e2e/.results",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000",
    locale: "ko-KR",
    timezoneId: "Asia/Seoul",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    launchOptions: {
      ...(chromium ? { executablePath: chromium } : {}),
      // 컨테이너 안이라 샌드박스 없이, 지도(WebGL)는 소프트웨어로 그린다
      args: ["--no-sandbox", "--disable-dev-shm-usage", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
    },
  },
});
