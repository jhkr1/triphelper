"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { friendlyError } from "@/lib/errors";
import { authSettled } from "@/lib/supabase";
import { acceptInvite } from "@/lib/trip-collab";
import { defaultTrip, readSharedTrip, tripName, type PlannerCountry } from "@/lib/trip-model";
import { LOADING, tripStore, type TripSnapshot } from "@/lib/trip-store";
import { flushSave, loadTrip, startTripSync } from "@/lib/trip-sync";
import type { Trip } from "@/types/trip";

/** 처음 온 사람의 기본 여행지: 한국 · 서울 (나라 데이터의 첫 도시) */
export const DEFAULT_COUNTRY = "south-korea";

/**
 * 플래너를 처음 열 때 어떤 일정을 보여 줄지 정하고, 자동 저장을 켠다.
 * 순서: 함께 짜기 초대(?invite=) → 새 여행(?new) → 내 여행 목록에서 고른 일정(?id=)
 *      → 공유 링크(#z= / 예전 #t=) → 나라 페이지에서 온 경우(?country=) → 저장된 일정 → 기본 일정
 * 공유 링크는 압축을 풀어야 해서 비동기로 읽는다. 개발 모드에서 effect가 두 번 돌아도 한 번만 처리한다.
 */
export function useTripOpening(snapshot: TripSnapshot, countries: PlannerCountry[], countryOf: (slug: string) => PlannerCountry | undefined) {
  const opened = useRef(false);
  const ready = useRef(false); // 처음 열기 처리가 끝났는지
  const [notice, setNotice] = useState("");
  // 내 여행 목록에서 고른 일정(?id=) · 새 여행(?new=1): 다 열기 전에는 이전 일정을 잠깐이라도 보여 주지 않는다
  // 주소는 useSearchParams로 읽는다: 다른 화면에서 넘어온 직후에는 window.location이 아직 이전 주소일 수 있다
  const searchParams = useSearchParams();
  const firstQuery = useRef(searchParams.toString());
  const [opening, setOpening] = useState(() => searchParams.has("id") || searchParams.has("new"));
  const [startSetup, setStartSetup] = useState(false);
  useEffect(() => { startTripSync(); }, []); // 로그인했으면 DB에 자동 저장
  // 로그아웃 등으로 이 기기의 일정이 지워지면 기본 일정으로 다시 시작
  useEffect(() => {
    if (snapshot === null && ready.current) tripStore.set(defaultTrip(countryOf(DEFAULT_COUNTRY) ?? countries[0]));
  }, [snapshot, countries, countryOf]);
  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    let cancelled = false;
    (async () => {
      // 일정 저장 칸이 계정마다 달라서 로그인 확인이 끝난 뒤에 연다
      // (먼저 넣으면 비로그인 칸에 들어갔다가, 로그인이 확인되는 순간 내 계정 칸의 일정이나 기본 일정으로 바뀐다)
      const auth = await authSettled();
      if (cancelled) return;
      // 함께 짜기 초대 링크(?invite=): 멤버가 되고 그 일정을 연다 (이 화면은 로그인해야 열린다)
      const invite = new URLSearchParams(window.location.search).get("invite");
      if (invite && auth.status === "in") {
        history.replaceState(null, "", window.location.pathname);
        let id: string | null = null;
        try {
          id = await acceptInvite(invite);
          await flushSave();
          const t = await loadTrip(id, auth.me.id, countries);
          if (cancelled) return;
          tripStore.set(t);
          setNotice(`${tripName(t, countryOf(t.country)?.name ?? "")}에 함께하게 됐어요`);
        } catch (e) {
          if (cancelled) return;
          // 초대 받기는 한국어 문구로 실패한다. 받은 뒤 일정 열기(loadTrip)는 DB 오류 원문(영어)이라 대신 안내한다
          setNotice(id ? "함께하게 됐지만 일정을 열지 못했어요. [내 여행]에서 다시 열어 주세요."
            : friendlyError(e, "초대 링크를 열지 못했어요"));
        }
        ready.current = true;
        return;
      }
      const query = new URLSearchParams(firstQuery.current);
      const wantedId = query.get("id");
      if (query.has("new") && auth.status === "in") {
        // 새 여행: 지금 일정을 저장해 두고 빈 일정으로. 나라 · 날짜를 먼저 정하게 여행 설정을 연다
        await flushSave();
        if (cancelled) return;
        const now = tripStore.getSnapshot();
        const base = now && now !== LOADING ? countryOf(now.country) : undefined;
        tripStore.set(defaultTrip(base ?? countryOf(DEFAULT_COUNTRY) ?? countries[0]));
        history.replaceState(null, "", window.location.pathname);
        setStartSetup(true);
        setOpening(false);
        ready.current = true;
        return;
      }
      if (wantedId && auth.status === "in") {
        const now = tripStore.getSnapshot();
        if (!(now && now !== LOADING && now.cloud?.id === wantedId)) {
          try {
            await flushSave();
            const t = await loadTrip(wantedId, auth.me.id, countries);
            if (cancelled) return;
            tripStore.set(t);
          } catch {
            if (cancelled) return;
            setNotice("그 일정을 열지 못했어요. 지워졌거나 함께 짜기에서 나왔을 수 있어요.");
          }
        }
        setOpening(false);
        ready.current = true;
        return;
      }
      setOpening(false);
      const shared = await readSharedTrip(window.location.hash, countryOf);
      if (cancelled) return;
      const wanted = new URLSearchParams(window.location.search).get("country");
      const saved = tripStore.getSnapshot();
      const savedTrip = saved && saved !== LOADING ? saved : null;
      // DB에 저장된 일정은 바꿔도 '내 여행 목록'에 남으므로 묻지 않는다
      const keep = (t: Trip | null) => !t?.days.some((d) => d.places.length) || Boolean(t?.cloud);
      if (shared !== "none" && shared !== "invalid") {
        if (keep(savedTrip) || confirm("공유받은 일정으로 바꿀까요? 지금 일정은 지워집니다.")) tripStore.set(shared);
        history.replaceState(null, "", window.location.pathname);
      } else if (wanted && countryOf(wanted) && savedTrip?.country !== wanted) {
        if (keep(savedTrip) || confirm(`${countryOf(wanted)!.name} 여행으로 새 일정을 만들까요? 지금 일정은 지워집니다.`)) {
          tripStore.set(defaultTrip(countryOf(wanted)!));
        }
      } else if (!savedTrip) {
        tripStore.set(defaultTrip(countryOf(DEFAULT_COUNTRY) ?? countries[0]));
      }
      ready.current = true;
    })();
    return () => { cancelled = true; opened.current = false; };
  }, [countries, countryOf]);

  return { notice, opening, startSetup };
}
