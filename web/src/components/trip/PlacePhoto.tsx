"use client";

import { useEffect, useState } from "react";
import { isWikimediaImage, knownPhoto, placePhoto, type Photo } from "@/lib/photos";
import type { Place } from "@/types/trip";

/* ───────── 사진 ───────── */

export function PlacePhoto({ place }: { place: Place }) {
  const key = `${place.wiki ?? ""}|${place.name}|${place.location?.lat ?? ""},${place.location?.lng ?? ""}|${place.image ?? ""}`;
  const [result, setResult] = useState<{ key: string; photo: Photo | null } | null>(null);
  useEffect(() => {
    let alive = true;
    placePhoto(place).then((photo) => { if (alive) setResult({ key, photo }); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- key가 장소의 사진 관련 값을 모두 담는다
  }, [key]);

  // 이미 찾아 둔 사진은 바로 보여 준다 (불러오는 회색 칸 깜빡임 없이)
  const photo = result?.key === key ? result.photo : knownPhoto(place);
  if (photo === undefined) return place.location || place.wiki ? <div className="stop__ph stop__ph--loading" /> : null;
  if (!photo || !isWikimediaImage(photo.src)) return null;
  return (
    <figure className="stop__ph">
      {/* eslint-disable-next-line @next/next/no-img-element -- 위키미디어 외부 이미지 */}
      <img src={photo.src} alt={place.name} loading="lazy" />
      <figcaption>
        {photo.page ? <a href={photo.page} target="_blank" rel="noopener noreferrer">{photo.credit}</a> : photo.credit}
      </figcaption>
    </figure>
  );
}
