"use client";

import { Icon, type IconName } from "@/components/ui/Icon";
import { friendlyError } from "@/lib/errors";
import { formatDistance, walkingMinutes } from "@/lib/geo";
import { fetchNearby, type NearbyPlace } from "@/lib/places";
import type { Place } from "@/types/trip";

/* ───────── 근처 추천 ───────── */

export type NearState = { status: "loading" } | { status: "done"; items: NearbyPlace[] } | { status: "error"; why: string };
export const nearCache = new Map<string, NearState>();
export const nearKey = (p: Place) => (p.location ? `${p.location.lat.toFixed(4)},${p.location.lng.toFixed(4)}` : "");

export function loadNearby(place: Place, exclude: Set<string>, onDone: () => void) {
  const key = nearKey(place);
  if (!key || (nearCache.has(key) && nearCache.get(key)!.status !== "error")) return;
  nearCache.set(key, { status: "loading" });
  fetchNearby(place.location!, exclude)
    .then((items) => nearCache.set(key, { status: "done", items }))
    .catch((err: unknown) => nearCache.set(key, { status: "error", why: friendlyError(err, "") }))
    .finally(onDone);
}

const KIND_ICON: Record<NearbyPlace["kind"], IconName> = { landmark: "landmark", image: "image", tree: "tree", bag: "bag", eye: "eye" };

export function NearbyPanel({ place, state, inTrip, onTake }: { place: Place; state: NearState | undefined; inTrip: Set<string>; onTake: (n: NearbyPlace) => void }) {
  if (!state || state.status === "loading") return <p className="near__msg">주변 1km의 장소를 찾는 중…</p>;
  if (state.status === "error") return <p className="near__msg">추천을 불러오지 못했습니다. 다시 시도해 주세요.{state.why && <> <small>({state.why})</small></>}</p>;
  if (!state.items.length) return <p className="near__msg">주변에서 추천할 곳을 찾지 못했습니다.</p>;
  return (
    <>
      <p className="near__hd">{place.name} 주변 1km · 유명한 순</p>
      <div className="near__list">
        {state.items.map((x) => (
          <div className="nc" key={x.name}>
            <div className="nc__img" style={{ backgroundImage: `url("${x.image}")` }}>{!x.image && <Icon name={KIND_ICON[x.kind]} />}</div>
            <div className="nc__body">
              <b>{x.name}</b>
              <small>도보 약 {walkingMinutes(x.meters)}분 · {formatDistance(x.meters)}</small>
              {inTrip.has(x.name)
                ? <button type="button" disabled>담음</button>
                : <button type="button" onClick={() => onTake(x)}>+ 일정에 담기</button>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
