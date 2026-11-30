"use client";

import { useState } from "react";
import { formatDistance } from "@/lib/geo";
import { nearestOrder, type RouteOrder } from "@/lib/route-order";
import type { ChangeOpts } from "@/lib/trip-undo";
import type { Place } from "@/types/trip";

const placesSig = (list: Place[]) => list.map((p) => `${p.id}@${p.time}@${p.location?.lat ?? ""},${p.location?.lng ?? ""}`).join("|");

/**
 * 가까운 순으로 정리: 바로 바꾸지 않고 미리 보여 준 뒤 [적용]으로 확정 (함께 짜는 일정이면 모두의 일정이 바뀌므로).
 * 다른 날로 가거나 그사이 일정이 바뀌면(다른 사람이 고친 경우 포함) 미리보기는 사라진다
 */
export function useTidy({ day, places, from, to, updatePlaces, toast }: {
  day: number; places: Place[]; from?: Place; to?: Place;
  updatePlaces: (fn: (places: Place[]) => Place[], opts?: ChangeOpts) => void; toast: (msg: string) => void;
}) {
  const [tidy, setTidy] = useState<{ day: number; sig: string; result: RouteOrder } | null>(null);
  const preview = tidy && tidy.day === day && tidy.sig === placesSig(places) ? tidy.result : null;

  function open() {
    const r = nearestOrder(places, from?.location, to?.location);
    if (!r) { setTidy(null); toast("이미 가까운 순서입니다"); return; }
    setTidy({ day, sig: placesSig(places), result: r });
  }

  function apply() {
    if (!tidy || !preview) return;
    const { sig, result } = tidy;
    updatePlaces((list) => (placesSig(list) === sig ? result.places : list),
      { undo: `가까운 순으로 정리했어요 · 총 이동 ${formatDistance(result.after)}` });
    setTidy(null);
  }

  return { preview, open, apply, close: () => setTidy(null) };
}

export function TidyPreview({ preview, places, withStay, onCancel, onApply }: {
  preview: RouteOrder; places: Place[]; withStay: boolean; onCancel: () => void; onApply: () => void;
}) {
  return (
    <section className="tidy" aria-label="가까운 순으로 정리 미리보기">
      <p className="tidy__hd">
        총 이동 <s>{formatDistance(preview.before)}</s> → <b>{formatDistance(preview.after)}</b>
      </p>
      <ol className="tidy__list">
        {preview.places.map((p, i) => (
          <li key={p.id} className={p.id !== places[i]?.id ? "is-moved" : undefined}>
            <span className="tidy__t">{p.time || "--:--"}</span>{p.name}
          </li>
        ))}
      </ol>
      <p className="tidy__note">
        {withStay ? "숙소까지 포함한 " : ""}직선거리 기준이라 실제 이동 거리와 다를 수 있어요.
        식당·공항·교통 일정과 위치가 없는 장소는 자리를 지킵니다.
      </p>
      <div className="tidy__acts">
        <button type="button" className="btn" onClick={onCancel}>취소</button>
        <button type="button" className="btn btn--pri" onClick={onApply}>적용</button>
      </div>
    </section>
  );
}
