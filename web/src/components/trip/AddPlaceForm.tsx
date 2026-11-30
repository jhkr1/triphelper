"use client";

import { useState, type FormEvent } from "react";
import { TimePicker } from "@/components/trip/TimePicker";
import { distanceMeters } from "@/lib/geo";
import { readErrorText, readLocation } from "@/lib/map-link";
import { isConfident, searchPlace, type PlaceCandidate } from "@/lib/places";
import { newId, sortByTime } from "@/lib/trip-model";
import type { ChangeOpts } from "@/lib/trip-undo";
import type { LatLng } from "@/types/destination";
import type { Place, Trip } from "@/types/trip";

/**
 * 장소 추가: 이름만 넣으면 위치를 찾아 지도에 표시 (후보가 여럿이면 고르기, 못 찾으면 위치 없이).
 * 구글 지도 좌표·링크(휴대폰 공유 링크 포함)·플러스 코드를 붙여 넣으면 그 자리로.
 * 방문 시간은 일정표가 가진다 (날짜를 바꾸면 다시 자동 제안하도록): time · onTimeChange(null = 자동)
 */
export function AddPlaceForm({ trip, countryCode, time, onTimeChange, updatePlaces, toast }: {
  trip: Trip; countryCode: string; time: string; onTimeChange: (time: string | null) => void;
  updatePlaces: (fn: (places: Place[]) => Place[], opts?: ChangeOpts) => void; toast: (msg: string) => void;
}) {
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [choices, setChoices] = useState<{ query: string; time: string; list: PlaceCandidate[] } | null>(null);

  const addPlace = (p: Omit<Place, "id">) => {
    updatePlaces((list) => sortByTime([...list, { id: newId(), ...p }]));
    setChoices(null);
    onTimeChange(null); // 다음 추가 시간은 다시 자동 제안
  };
  const fromCandidate = (c: PlaceCandidate, t: string, n: string): Omit<Place, "id"> =>
    ({ time: t, name: n, category: c.category, location: c.location, ...(c.wiki ? { wiki: c.wiki } : {}) });

  /** 이름 없이 붙여 넣은 좌표: 다음 입력을 장소 이름으로 받는다 */
  const [pendingLoc, setPendingLoc] = useState<{ location: LatLng; time: string } | null>(null);
  /** 공유 링크·플러스 코드를 읽지 못했을 때 안내 */
  const [readError, setReadError] = useState("");

  const addAt = (n: string, location: LatLng, t: string) => {
    addPlace({ time: t, name: n, category: "", location });
    setPendingLoc(null);
    toast(distanceMeters(location, trip.center) > 2_500_000
      ? `${n}을(를) 넣었습니다 · 여행지에서 꽤 먼 곳이에요. 지도에서 위치를 확인해 주세요`
      : `지도에 표시했습니다 · ${n}`);
  };

  async function onAdd(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    if (!n || busy) return;
    setReadError("");
    if (pendingLoc) { setName(""); addAt(n, pendingLoc.location, pendingLoc.time); return; }
    setBusy(true);
    // 구글 지도 좌표·링크(휴대폰 공유 링크 포함)·플러스 코드를 붙여 넣은 경우 (지도 검색에 없는 곳)
    const parsed = await readLocation(n, trip.center);
    if (typeof parsed === "string") { setBusy(false); setReadError(readErrorText[parsed]); return; }
    if (parsed) {
      setBusy(false);
      setName("");
      setChoices(null);
      if (parsed.name) addAt(parsed.name, parsed.location, time);
      else setPendingLoc({ location: parsed.location, time });
      return;
    }
    const results = await searchPlace(n, countryCode, trip.center, "place", Boolean(trip.city));
    setBusy(false);
    setName("");
    if (isConfident(results)) {
      addPlace(fromCandidate(results[0], time, n));
      toast(`지도에 표시했습니다 · ${results[0].name}`);
    } else if (results.length) {
      setChoices({ query: n, time, list: results });
    } else {
      addPlace({ time, name: n, category: "" });
      toast("위치를 찾지 못했습니다. 지도에서 지정하거나 구글 지도 링크로 지정할 수 있습니다.");
    }
  }

  return (
    <>
      <form className="add" onSubmit={onAdd}>
        <TimePicker value={time} onChange={onTimeChange} label="방문 시간" />
        <input
          key={pendingLoc ? "name" : "search"}
          autoFocus={Boolean(pendingLoc)}
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setReadError(""); }}
          onKeyDown={(e) => { if (e.key === "Escape" && pendingLoc) { setPendingLoc(null); setName(""); } }}
          placeholder={pendingLoc ? "장소 이름 (위치는 받았어요)" : "가고 싶은 장소 (이름 또는 구글 지도 링크)"}
          aria-label={pendingLoc ? "장소 이름 (위치는 받았어요)" : "장소 이름 또는 구글 지도 좌표·링크"}
          autoComplete="off"
        />
        <button className="btn btn--pri" type="submit" disabled={busy}>{busy ? "위치 찾는 중…" : "+ 추가"}</button>
      </form>
      {pendingLoc && (
        <p className="add__note add__note--ok">
          위치를 읽었어요 ({pendingLoc.location.lat.toFixed(5)}, {pendingLoc.location.lng.toFixed(5)}). 지도에 보일 장소 이름을 적어 주세요.
          <button type="button" className="add__cancel" onClick={() => { setPendingLoc(null); setName(""); }}>취소</button>
        </p>
      )}
      {readError && <p className="add__note add__note--warn" role="alert">{readError}</p>}

      {choices && (
        <div className="choices">
          <p>{choices.list.length > 1 ? `"${choices.query}" 후보가 여러 개입니다. 위치를 선택하세요.` : `"${choices.query}"이(가) 이곳이 맞나요?`}</p>
          {choices.list.map((c, i) => (
            <button key={i} type="button" onClick={() => addPlace(fromCandidate(c, choices.time, choices.query))}>
              <b>{c.name}</b><small>{c.sub}</small>
            </button>
          ))}
          <button type="button" className="none" onClick={() => addPlace({ time: choices.time, name: choices.query, category: "" })}>
            위치 없이 추가
          </button>
        </div>
      )}
    </>
  );
}
