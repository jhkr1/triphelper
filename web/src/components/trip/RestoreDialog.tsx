"use client";

import { useEffect, useRef } from "react";
import type { VersionDiff } from "@/lib/trip-versions";

/** 예전 일정으로 되돌리기 전에 무엇이 바뀌는지 알려 주는 확인 창 */
export function RestoreDialog({ when, diff, onConfirm, onClose }: { when: string; diff: VersionDiff; onConfirm: () => void; onClose: () => void }) {
  const okRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    okRef.current?.focus();
    return () => back?.focus();
  }, []);
  const parts = [
    diff.back.size ? `장소 ${diff.back.size}곳이 다시 생기고` : "",
    diff.later.length ? `그 뒤에 넣은 ${diff.later.length}곳(${diff.later.slice(0, 2).map((p) => p.name).join(", ")}${diff.later.length > 2 ? " 등" : ""})은 빠져요` : "",
    diff.moved.size ? `${diff.moved.size}곳은 그때 자리로 돌아가요` : "",
  ].filter(Boolean);
  return (
    <div className="pub" role="presentation" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div
        className="pub__box restore"
        role="dialog"
        aria-modal="true"
        aria-labelledby="restore-title"
        onKeyDown={(e) => {
          if (e.key === "Escape") { e.stopPropagation(); onClose(); }
          if (e.key === "Tab") { e.preventDefault(); (document.activeElement === okRef.current ? e.currentTarget.querySelector<HTMLElement>("button") : okRef.current)?.focus(); }
        }}
      >
        <div className="pub__hd">
          <h2 id="restore-title">{when} 일정으로 되돌릴까요?</h2>
        </div>
        <p className="restore__what">{parts.length ? `${parts.join(", ")}.` : "날짜·숙소·메모 등이 그때로 돌아가요."}</p>
        <p className="pub__msg">지금 일정도 기록에 남으니 언제든 다시 돌아올 수 있어요. 준비물 체크는 그대로예요.</p>
        <div className="pub__act">
          <button className="btn" type="button" onClick={onClose}>취소</button>
          <button className="btn btn--pri" type="button" ref={okRef} onClick={onConfirm}>되돌리기</button>
        </div>
      </div>
    </div>
  );
}
