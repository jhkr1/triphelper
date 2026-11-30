"use client";

import { directionsUrl, distanceMeters, formatDistance, walkingMinutes, WALKABLE_METERS } from "@/lib/geo";
import type { Place } from "@/types/trip";

/* ───────── 장소 사이 이동 ───────── */

/** 앞 장소 → 다음 장소: 가까우면 도보 시간, 멀면 거리 + 대중교통 길찾기(지도 앱) */
export function Leg({ from, to, countryCode, hidden = false }: { from: Place; to: Place; countryCode: string; hidden?: boolean }) {
  if (!from.location || !to.location) return null;
  const meters = distanceMeters(from.location, to.location);
  const walk = meters <= WALKABLE_METERS;
  const a = { name: from.name, location: from.location };
  const b = { name: to.name, location: to.location };
  const appName = countryCode === "kr" ? "카카오맵" : "구글 지도";
  return (
    <li className={hidden ? "leg leg--hidden" : "leg"} aria-label={`${from.name}에서 ${to.name}까지`} aria-hidden={hidden || undefined}>
      <span className="leg__line" aria-hidden="true" />
      <span className="leg__info">
        {walk ? `도보 약 ${walkingMinutes(meters)}분 · ${formatDistance(meters)}` : `약 ${formatDistance(meters)}`}
        <a href={directionsUrl(a, b, countryCode, walk ? "walk" : "transit")} target="_blank" rel="noopener noreferrer" title={`${appName}에서 길찾기`}>
          {walk ? "길찾기" : "대중교통 길찾기"}<span className="sr-only"> ({appName}, 새 창)</span>
        </a>
      </span>
    </li>
  );
}
