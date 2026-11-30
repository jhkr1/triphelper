"use client";

import { useEffect, useState } from "react";
import { friendlyError } from "@/lib/errors";
import { BASE_PATH } from "@/lib/site";
import { getViewLink, makeViewLink, viewUrl } from "@/lib/trip-link";
import { shareUrl, tripName } from "@/lib/trip-model";
import { flushSave } from "@/lib/trip-sync";
import type { Trip, TripRole } from "@/types/trip";

/**
 * 링크 공유
 * - DB에 저장된 일정: 보기 전용 링크(짧은 주소). 주인은 없으면 만들고, 멤버는 주인이 켜 둔 링크가 있을 때만
 * - 그 밖(저장 전 · 링크 공유로 받은 일정 등): 일정 전체를 주소에 담은 링크
 */
export function useShareLink(trip: Trip, countryName: string, role: TripRole, toast: (msg: string) => void) {
  // 공유 링크는 압축이 비동기라 일정이 바뀔 때마다 미리 만들어 둔다. 주소는 지금 열린 사이트 기준 (로컬에서 만든 링크가 배포 사이트의 없는 주소로 가지 않도록)
  // 누르는 순간 바로 공유 창·복사를 열어야 휴대폰(특히 사파리)이 막지 않는다.
  const [link, setLink] = useState<{ trip: Trip; url: string } | null>(null);
  useEffect(() => {
    let cancelled = false;
    shareUrl(window.location.origin + BASE_PATH, trip).then((url) => { if (!cancelled) setLink({ trip, url }); }, () => {});
    return () => { cancelled = true; };
  }, [trip]);
  // 저장된 일정의 보기 전용 링크 (짧은 주소). 켜져 있는지 미리 알아 둔다 (code: null = 꺼짐)
  const cloudId = trip.cloud?.id ?? null;
  const [viewLink, setViewLink] = useState<{ tripId: string; code: string | null } | null>(null);
  useEffect(() => {
    if (!cloudId) return;
    let cancelled = false;
    getViewLink(cloudId).then((code) => { if (!cancelled) setViewLink({ tripId: cloudId, code }); }, () => {});
    return () => { cancelled = true; };
  }, [cloudId]);
  const viewCode = viewLink && viewLink.tripId === cloudId ? viewLink.code : undefined; // undefined = 아직 모름
  /** 함께 짜기 창에서 보기 링크를 켜고 끄면 알려 준다 */
  const setViewCode = (code: string | null) => { if (cloudId) setViewLink({ tripId: cloudId, code }); };

  async function share() {
    const origin = window.location.origin;
    let failed = "";
    let url: string | Promise<string>;
    let done = "공유 링크를 복사했습니다";
    if (cloudId && (role === "owner" || viewCode)) {
      void flushSave(); // 방금 고친 내용이 링크에 보이도록 기다리던 저장을 바로
      url = viewCode
        ? viewUrl(origin, viewCode)
        : makeViewLink(cloudId).then(
            (code) => { setViewLink({ tripId: cloudId, code }); return viewUrl(origin, code); },
            (e: unknown) => { failed = friendlyError(e, "링크를 만들지 못했어요"); throw e; },
          );
      done = "보기 링크를 복사했습니다 · 일정을 고치면 받은 사람에게도 반영돼요";
    } else {
      url = link?.trip === trip ? link.url : shareUrl(origin + BASE_PATH, trip);
    }
    // 휴대폰: 기본 공유 창(카카오톡·문자 등). 컴퓨터는 공유 창보다 복사가 익숙하므로 복사한다.
    if (typeof url === "string" && navigator.share && matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: `${tripName(trip, countryName)} 일정`, url });
        return;
      } catch (e) {
        if ((e as DOMException).name === "AbortError") return; // 공유 창을 닫은 경우
      }
    }
    try {
      if (typeof url === "string") {
        await navigator.clipboard.writeText(url);
      } else {
        // 링크가 아직 준비 중이면 완성될 링크(Promise)를 바로 넘겨 '누른 순간'의 복사로 처리되게 한다 (사파리)
        const pending = url;
        try {
          await navigator.clipboard.write([new ClipboardItem({ "text/plain": pending.then((u) => new Blob([u], { type: "text/plain" })) })]);
        } catch {
          await navigator.clipboard.writeText(await pending);
        }
      }
      toast(done);
    } catch {
      toast(failed || "이 환경에서는 복사할 수 없습니다");
    }
  }

  return { share, viewCode, setViewCode };
}
