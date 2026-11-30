"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { distanceMeters } from "@/lib/geo";
import { readErrorText, readLocation } from "@/lib/map-link";
import type { LatLng } from "@/types/destination";
import type { Place } from "@/types/trip";

/* ───────── 메모 ───────── */

/** 카드 안 입력칸에서 글자를 고르거나 누를 때 카드가 끌려가지 않게 */
export const noDrag = { onMouseDown: (e: React.SyntheticEvent) => e.stopPropagation(), onTouchStart: (e: React.SyntheticEvent) => e.stopPropagation() };

/** 장소 메모: 메모를 누르면 바로 고치고, 칸 밖을 누르거나 저장하면 저장 (Esc: 취소, Ctrl+Enter: 저장) */
export function MemoEditor({ place, onSave, onClose, placeholder = "예: 입장권 미리 예매 · 2층 카페 추천 · 월요일 휴무" }: {
  place: Place; onSave: (memo: string) => void; onClose: () => void; placeholder?: string;
}) {
  const [draft, setDraft] = useState(place.memo ?? "");
  const save = () => { onSave(draft.trim()); onClose(); };
  return (
    <div className="memo-edit" {...noDrag}>
      <textarea
        autoFocus
        rows={3}
        maxLength={500}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder={placeholder}
        aria-label={`${place.name} 메모`}
        onKeyDown={(e) => {
          e.stopPropagation();
          if (e.key === "Escape") onClose();
          if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) save();
        }}
        onBlur={(e) => { if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node | null)) save(); }}
      />
      <div className="memo-edit__btns">
        <button type="button" className="btn" onClick={onClose}>취소</button>
        <button type="button" className="btn btn--pri" onClick={save}>저장</button>
      </div>
    </div>
  );
}

/**
 * 위치를 못 찾은 장소·숙소: 지도에서 직접 찍거나, 구글 지도의 좌표·링크를 붙여 넣는다
 * (지도 검색(OSM)에 없는 곳이 많아서)
 */
export function MissingLocation({ name, center, onPickOnMap, onSet, toast }: {
  name: string; center: LatLng; onPickOnMap: () => void; onSet: (location: LatLng) => void; toast: (msg: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const close = () => { setOpen(false); setValue(""); setError(""); };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy || !value.trim()) return;
    setBusy(true);
    const r = await readLocation(value, center);
    setBusy(false);
    if (typeof r === "string") { setError(readErrorText[r]); return; }
    if (!r) { setError("좌표나 구글 지도 링크를 읽지 못했어요. 예: 35.6938, 139.7679"); return; }
    onSet(r.location);
    close();
    toast(distanceMeters(r.location, center) > 2_500_000
      ? `${name} 위치를 넣었습니다 · 여행지에서 꽤 먼 곳이에요. 지도에서 확인해 주세요`
      : `${name} 위치를 지도에 표시했습니다`);
  }

  return (
    <>
      <button type="button" className="tag tag--warn" onClick={onPickOnMap}><Icon name="pin" />위치 미지정 · 지도에서 지정</button>
      {!open && <button type="button" className="tag tag--paste" onClick={() => setOpen(true)}>구글 지도 링크로 지정</button>}
      {open && (
        <form className="loc-paste" onSubmit={submit} {...noDrag}>
          <input
            autoFocus
            type="text"
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(""); }}
            onKeyDown={(e) => { e.stopPropagation(); if (e.key === "Escape") close(); }}
            placeholder="구글 지도 공유 링크 또는 좌표"
            aria-label={`${name} 위치 (구글 지도 좌표 또는 링크)`}
            aria-invalid={Boolean(error)}
            autoComplete="off"
          />
          <button type="submit" className="btn btn--pri" disabled={busy}>{busy ? "읽는 중…" : "지정"}</button>
          <button type="button" className="btn" onClick={close}>취소</button>
          <p className={`loc-paste__hint${error ? " loc-paste__hint--err" : ""}`} role={error ? "alert" : undefined}>
            {error || "구글 지도 앱의 '공유' 링크, PC 주소창 링크, 좌표(우클릭·길게 누르기로 복사) 모두 돼요"}
          </p>
        </form>
      )}
    </>
  );
}
