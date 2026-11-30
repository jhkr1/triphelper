import { describe, expect, it } from "vitest";
import { friendlyError } from "@/lib/errors";

describe("friendlyError", () => {
  it("lib·DB가 던진 한국어 안내는 그대로", () => {
    expect(friendlyError(new Error("일정은 100개까지 저장할 수 있어요"), "기본")).toBe("일정은 100개까지 저장할 수 있어요");
  });

  it("Supabase 오류 객체(Error가 아니어도 message가 있으면)도 한국어면 그대로", () => {
    expect(friendlyError({ message: "오늘은 더 올릴 수 없어요", code: "P0001" }, "기본")).toBe("오늘은 더 올릴 수 없어요");
  });

  it("영어 원문은 기본 문구로", () => {
    expect(friendlyError(new Error("JSON object requested, multiple (or no) rows returned"), "열지 못했어요")).toBe("열지 못했어요");
    expect(friendlyError(new TypeError("Failed to fetch"), "열지 못했어요")).toBe("열지 못했어요");
  });

  it("message가 없는 값은 기본 문구로", () => {
    expect(friendlyError("문자열", "기본")).toBe("기본");
    expect(friendlyError(null, "기본")).toBe("기본");
    expect(friendlyError(undefined, "")).toBe("");
  });
});
