"use client";

import { useState } from "react";
import { TRIP_TITLE_MAX } from "@/lib/trip-model";

/**
 * 여행 이름: 누르면 그 자리에서 고친다 (Enter·칸 밖 누르기: 저장, Esc: 취소).
 * 비우거나 기본 이름과 같게 하면 붙인 이름을 지워 "도시 여행"으로 돌아간다.
 */
export function TripTitle({ name, auto, canEdit, onRename }: { name: string; auto: string; canEdit: boolean; onRename: (title: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null); // null: 고치는 중이 아님
  if (!canEdit) return <span className="trip-name">{name}</span>;
  if (draft === null) {
    return (
      <button type="button" className="trip-name trip-name--btn" onClick={() => setDraft(name)} aria-label={`여행 이름 바꾸기: ${name}`}>
        {name}
      </button>
    );
  }
  const save = () => {
    const to = draft.trim();
    setDraft(null);
    if ((to || auto) === name) return;
    onRename(to === auto ? "" : to);
  };
  return (
    <input
      autoFocus
      className="trip-name__in"
      value={draft}
      maxLength={TRIP_TITLE_MAX}
      placeholder={auto}
      aria-label="여행 이름 (비우면 기본 이름)"
      onFocus={(e) => e.currentTarget.select()}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") { e.preventDefault(); save(); }
        if (e.key === "Escape") setDraft(null);
      }}
      onBlur={save}
    />
  );
}
