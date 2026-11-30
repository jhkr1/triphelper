"use client";

import { useEffect, useRef } from "react";
import { LOADING, tripStore } from "@/lib/trip-store";
import type { UndoHistory } from "@/lib/trip-undo";

/**
 * Ctrl+Z 되돌리기 · Ctrl+Shift+Z (Ctrl+Y) 다시 하기.
 * 글자를 고치는 칸 안에서는 브라우저의 글자 되돌리기를 그대로 둔다. active가 아니면(보기 전용 · 체크리스트 탭) 듣지 않는다
 */
export function useUndoKeys(active: boolean, history: UndoHistory, toast: (msg: string) => void) {
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  const onUndoKey = (e: KeyboardEvent) => {
    if (!active || !(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = e.key.toLowerCase();
    const redo = (k === "z" && e.shiftKey) || (k === "y" && !e.shiftKey);
    if (!redo && !(k === "z" && !e.shiftKey)) return;
    const el = e.target as HTMLElement | null;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    e.preventDefault();
    const now = tripStore.getSnapshot();
    if (!now || now === LOADING) return;
    const next = redo ? history.redo(now) : history.undo(now);
    if (!next) { toast(redo ? "다시 할 것이 없어요" : "되돌릴 것이 없어요"); return; }
    tripStore.set(next);
    toast(redo ? "다시 했어요" : "되돌렸어요");
  };
  useEffect(() => { keyRef.current = onUndoKey; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
