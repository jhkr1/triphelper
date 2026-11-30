import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/** 파일 하나의 최대 줄 수 (빈 줄·주석 제외). 넘으면 역할별로 나눈다 */
const MAX_LINES = 400;

/**
 * 이미 MAX_LINES를 넘은 파일: 지금 크기를 상한으로 묶어 더 커지지 않게 한다.
 * 파일을 나눠 줄이면 여기서 지우거나 숫자를 낮춘다 (늘리지 않는다).
 */
const OVERSIZED = {
  "src/components/trip/Itinerary.tsx": 904,
  "src/components/trip/TripPlanner.tsx": 651,
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/data/**", "src/**/*.test.ts"],
    rules: { "max-lines": ["error", { max: MAX_LINES, skipBlankLines: true, skipComments: true }] },
  },
  ...Object.entries(OVERSIZED).map(([file, max]) => ({
    files: [file],
    rules: { "max-lines": ["error", { max, skipBlankLines: true, skipComments: true }] },
  })),
  {
    // 화면에 오류 원문(영어 DB·네트워크 메시지)이 그대로 나가지 않게
    files: ["src/components/**/*.tsx", "src/app/**/*.tsx"],
    rules: {
      "no-restricted-syntax": ["error", {
        selector: "ConditionalExpression[test.operator='instanceof'][test.right.name='Error'][consequent.property.name='message']",
        message: "오류 문구는 friendlyError(e, \"기본 문구\") (src/lib/errors.ts)로 만든다. DB·네트워크 오류 원문(영어)이 화면에 나가지 않게.",
      }],
    },
  },
]);

export default eslintConfig;
