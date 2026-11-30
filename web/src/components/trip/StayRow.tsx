"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { MemoEditor, MissingLocation } from "@/components/trip/PlaceInputs";
import { distanceMeters } from "@/lib/geo";
import { readErrorText, readLocation } from "@/lib/map-link";
import { isConfident, searchPlace, type PlaceCandidate } from "@/lib/places";
import type { LatLng } from "@/types/destination";
import type { Place, Trip } from "@/types/trip";

/* ───────── 숙소 ───────── */

type StayChoices = { query: string; list: PlaceCandidate[] };

/** 그날 밤 숙소 칸: 비었으면 검색, 있으면 이름·위치 지정·바꾸기·빼기 */
export function StayRow({ stay, dayNo, countryCode, center, nearCity, onSet, onMemo, onLocate, onRemove, onPickRequest, toast }: {
  stay?: Place; dayNo: number; countryCode: string; center: Trip["center"]; nearCity: boolean;
  onSet: (stay: Omit<Place, "id">) => void; onMemo: (memo: string) => void; onLocate: (location: LatLng) => void;
  onRemove: () => void; onPickRequest: (id: string) => void; toast: (msg: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [memoOpen, setMemoOpen] = useState(false);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [choices, setChoices] = useState<StayChoices | null>(null);
  /** 마지막으로 찾아본 숙소 이름: 못 찾은 뒤 좌표를 붙여 넣으면 이 이름으로 넣는다 */
  const [named, setNamed] = useState("");
  /** 이름 없이 받은 좌표: 다음 입력을 숙소 이름으로 받는다 */
  const [coord, setCoord] = useState<LatLng | null>(null);
  /** 공유 링크·플러스 코드를 읽지 못했을 때 안내 */
  const [readError, setReadError] = useState("");

  const close = () => { setOpen(false); setChoices(null); setQ(""); setNamed(""); setCoord(null); setReadError(""); };

  const pick = (c: PlaceCandidate | null, name: string) => {
    onSet({ time: "", name, category: "숙소", ...(c ? { location: c.location } : {}), ...(c?.wiki ? { wiki: c.wiki } : {}) });
    close();
  };

  /** 붙여 넣은 좌표로 넣기 (여행지에서 아주 멀면 위도·경도 순서가 바뀌었을 수 있어 알려 준다) */
  const putAt = (name: string, location: LatLng) => {
    onSet({ time: "", name, category: "숙소", location });
    close();
    toast(distanceMeters(location, center) > 2_500_000
      ? `숙소를 넣었습니다 · 여행지에서 꽤 먼 곳이에요. 지도에서 위치를 확인해 주세요`
      : `숙소를 지도에 표시했습니다 · ${name}`);
  };

  async function onSearch(e: FormEvent) {
    e.preventDefault();
    const n = q.trim();
    if (!n) return;
    if (coord) { putAt(n, coord); return; } // 좌표를 받은 뒤 이름 입력
    if (busy) return;
    setReadError("");
    setBusy(true);
    // 좌표·구글 지도 링크(휴대폰 공유 링크 포함)·플러스 코드인지 먼저
    const parsed = await readLocation(n, center);
    if (typeof parsed === "string") { setBusy(false); setReadError(readErrorText[parsed]); setChoices(null); return; }
    if (parsed) {
      setBusy(false);
      const name = parsed.name ?? named;
      if (name) putAt(name, parsed.location);
      else { setCoord(parsed.location); setQ(""); setChoices(null); }
      return;
    }
    const results = await searchPlace(n, countryCode, center, "stay", nearCity);
    setBusy(false);
    if (isConfident(results)) {
      pick(results[0], n);
      toast(`숙소를 지도에 표시했습니다 · ${results[0].name}`);
    } else {
      setNamed(n);
      setChoices({ query: n, list: results });
    }
  }

  /** 구글 지도에서 좌표 복사하는 방법 (검색에 없는 숙소) */
  const howTo = (
    <div className="stay__how">
      <b>구글 지도에서 위치 가져오기</b>
      <ul>
        <li><span>휴대폰</span>구글 지도 앱에서 숙소를 열고 [공유] → 링크 복사</li>
        <li><span>PC</span>숙소를 누른 뒤 주소창 링크를 복사하거나, 숙소 자리를 우클릭 → 맨 위 숫자(좌표)를 눌러 복사</li>
      </ul>
      <p>복사한 것을 위 칸에 붙여 넣고 [찾기]를 누르세요.{named ? ` '${named}' 이름으로 넣어요.` : ""}</p>
    </div>
  );

  if (stay && !open) {
    return (
      <li className="stay">
        <span className="stay__ic" aria-hidden="true"><Icon name="bed" /></span>
        <div className="stay__body">
          <small>{dayNo}일차 밤 숙소</small>
          <b>{stay.name}</b>
          {!stay.location && (
            <div className="tags">
              <MissingLocation name={stay.name} center={center} onPickOnMap={() => onPickRequest(stay.id)} onSet={onLocate} toast={toast} />
            </div>
          )}
          {memoOpen ? (
            <MemoEditor
              place={stay}
              onSave={onMemo}
              onClose={() => setMemoOpen(false)}
              placeholder={"예: 체크인 15:00 · 체크아웃 11:00\n체크인 전후 짐 보관 가능 · 조식 7~10시"}
            />
          ) : stay.memo ? (
            <button type="button" className="stop__memo stay__memo" onClick={() => setMemoOpen(true)} aria-label={`${stay.name} 메모 고치기: ${stay.memo}`}>
              {stay.memo}
            </button>
          ) : (
            <button type="button" className="memo-btn stay__memo-btn" onClick={() => setMemoOpen(true)}>
              <Icon name="note" />메모
            </button>
          )}
        </div>
        {/* 바꾸기에서 좌표만 붙여 넣으면 지금 이름을 그대로 쓴다 (위치 미지정 숙소에 위치 넣기) */}
        <button type="button" className="stay__btn" onClick={() => { setQ(""); setNamed(stay.name); setOpen(true); }}>바꾸기</button>
        <button className="icon-btn" type="button" aria-label={`${dayNo}일차 숙소 빼기`} onClick={onRemove}><Icon name="x" /></button>
      </li>
    );
  }

  if (!open) {
    return (
      <li className="stay stay--empty">
        <button type="button" className="stay__add" onClick={() => setOpen(true)}>
          <Icon name="plus" />{dayNo}일차 밤 숙소 추가
        </button>
      </li>
    );
  }

  return (
    <li className="stay stay--search">
      <form className="stay__form" onSubmit={onSearch}>
        <input
          key={coord ? "name" : "search"}
          autoFocus
          type="text"
          value={q}
          onChange={(e) => { setQ(e.target.value); if (!coord) { setChoices(null); setReadError(""); } }}
          placeholder={coord ? "숙소 이름 (예: Aka Hotel)" : "숙소 이름, 또는 구글 지도 공유 링크"}
          aria-label={coord ? `${dayNo}일차 밤 숙소 이름 (위치는 받았어요)` : `${dayNo}일차 밤 숙소 이름 또는 구글 지도 링크`}
          autoComplete="off"
        />
        <button className="btn btn--pri" type="submit" disabled={busy}>{busy ? "찾는 중…" : coord ? "넣기" : "찾기"}</button>
        <button className="btn" type="button" onClick={close}>닫기</button>
      </form>
      {coord ? (
        <p className="stay__hint stay__hint--ok">
          위치를 읽었어요 ({coord.lat.toFixed(5)}, {coord.lng.toFixed(5)}). 지도에 보일 숙소 이름을 적어 주세요.
        </p>
      ) : readError ? (
        <p className="stay__hint stay__hint--warn" role="alert">{readError}</p>
      ) : (
        <p className="stay__hint">못 찾으면 영문 이름으로 검색하거나, 구글 지도 앱의 &lsquo;공유&rsquo; 링크를 붙여 넣으세요.</p>
      )}
      {choices && (
        <div className="choices">
          <p>{choices.list.length ? `"${choices.query}" 숙소 후보입니다. 맞는 곳을 고르세요.` : `"${choices.query}"을(를) 찾지 못했습니다.`}</p>
          {choices.list.map((c, i) => (
            <button key={i} type="button" onClick={() => pick(c, choices.query)}>
              <b>{c.name}</b><small>{c.sub}</small>
            </button>
          ))}
          <button type="button" className="none" onClick={() => { pick(null, choices.query); toast("숙소를 넣었습니다. 지도에서 위치를 지정할 수 있습니다."); }}>
            위치 없이 넣기 (나중에 지도에서 지정)
          </button>
          {howTo}
        </div>
      )}
    </li>
  );
}
