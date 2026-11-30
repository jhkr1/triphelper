"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { TripMap } from "@/components/trip/TripMap";
import { Itinerary } from "@/components/trip/Itinerary";
import { ChecklistPanel } from "@/components/trip/ChecklistPanel";
import { TripSetup, type SetupResult } from "@/components/trip/TripSetup";
import { CollabDialog } from "@/components/trip/CollabDialog";
import { ActivityPanel } from "@/components/trip/ActivityPanel";
import { SyncBadge } from "@/components/trip/MyTrips";
import { PublishDialog } from "@/components/board/PublishDialog";
import { SharedTripView } from "@/components/trip/SharedTripView";
import { StarterRoute } from "@/components/trip/StarterRoute";
import { TripTitle } from "@/components/trip/TripTitle";
import { RestoreDialog } from "@/components/trip/RestoreDialog";
import { useTripOpening } from "@/components/trip/useTripOpening";
import { PlannerToast, usePlannerToast } from "@/components/trip/usePlannerToast";
import { useShareLink } from "@/components/trip/useShareLink";
import { usePlannerInfo } from "@/components/trip/usePlannerInfo";
import { useUndoKeys } from "@/components/trip/useUndoKeys";
import { LOADING, normalizeTrip, tripStore } from "@/lib/trip-store";
import { noteActivity } from "@/lib/trip-sync";
import { authStore } from "@/lib/supabase";
import {
  addDays, createTrip, dateParts, defaultTrip, nightsBetween, sampleTrip, tripName, withDatesUnset, type PlannerCountry,
} from "@/lib/trip-model";
import { flagUrl } from "@/lib/geo";
import { applyChange, contentOf, createUndoHistory, type ChangeOpts } from "@/lib/trip-undo";
import { getVersion, putBack, versionDiff, whenLabel, type TripVersion } from "@/lib/trip-versions";
import { eul } from "@/lib/trip-merge";
import type { LatLng } from "@/types/destination";
import type { Place, Trip } from "@/types/trip";
import { fillTripFromPost, type Post } from "@/lib/posts";

/** 내 여행. 보기 전용 링크(?v=코드)로 열었으면 그 일정을 읽기 전용으로 보여 준다 */
export function TripPlanner({ countries }: { countries: PlannerCountry[] }) {
  // 이 화면은 로그인 확인 뒤(브라우저)에만 그려지므로 처음 값을 주소에서 바로 읽는다
  const [viewCode, setViewCode] = useState(() => (typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("v")));
  if (viewCode) {
    return (
      <SharedTripView
        code={viewCode}
        countries={countries}
        onDone={() => { history.replaceState(null, "", window.location.pathname); setViewCode(null); }}
      />
    );
  }
  return <PlannerMain countries={countries} />;
}

/** 여행 설정 · 일정표(지도) · 체크리스트. 일정은 브라우저에 자동 저장된다. */
function PlannerMain({ countries }: { countries: PlannerCountry[] }) {
  const snapshot = useSyncExternalStore(tripStore.subscribe, tripStore.getSnapshot, tripStore.getServerSnapshot);
  const countryOf = useCallback((slug: string) => countries.find((c) => c.slug === slug), [countries]);

  const { notice, opening, startSetup } = useTripOpening(snapshot, countries, countryOf);

  if (snapshot === LOADING || snapshot === null || opening) {
    return <div className="wrap"><p style={{ color: "var(--mute)" }}>일정을 불러오는 중…</p></div>;
  }
  return <PlannerBody trip={snapshot} countries={countries} countryOf={countryOf} notice={notice} startSetup={startSetup} />;
}

/** [이때 보기]로 보고 있는 예전 일정 */
interface Peek { tripId: string; version: TripVersion }

function PlannerBody({ trip: saved, countries, countryOf, notice, startSetup = false }: {
  trip: Trip; countries: PlannerCountry[]; countryOf: (s: string) => PlannerCountry | undefined; notice: string;
  /** 새 여행으로 열었을 때: 여행 설정(나라 · 날짜)을 열어 둔다 */
  startSetup?: boolean;
}) {
  // 예전 일정을 보는 동안 화면에는 그 일정을 보기 전용으로 그린다 (저장된 지금 일정은 그대로). 다른 일정으로 바뀌면 닫힌다
  const [peekState, setPeek] = useState<Peek | null>(null);
  const peek = peekState && peekState.tripId === saved.cloud?.id ? peekState : null;
  const trip: Trip = peek
    ? normalizeTrip({ ...peek.version.data, checklist: saved.checklist, ...(saved.cloud ? { cloud: saved.cloud } : {}) })
    : saved;
  const diff = peek ? versionDiff(peek.version.data, contentOf(saved)) : null;
  const country = countryOf(trip.country) ?? countries[0];
  const [tab, setTab] = useState<"plan" | "check">("plan");
  const [day, setDay] = useState(0);
  const [mapDay, setMapDay] = useState<"all" | number>("all");
  const [setupOpen, setSetupOpen] = useState(startSetup);
  const auth = useSyncExternalStore(authStore.subscribe, authStore.getSnapshot, authStore.getServerSnapshot);
  const [publishOpen, setPublishOpen] = useState(false);
  const [collabOpen, setCollabOpen] = useState(false);
  const closeCollab = useCallback(() => setCollabOpen(false), []);
  // 함께 짜는 일정에서 나의 권한: 보기만이면 일정은 고칠 수 없다 (준비물은 내 것이라 고칠 수 있음)
  const role = trip.cloud?.role ?? "owner";
  const viewer = role === "viewer" || peek !== null;
  const closePublish = useCallback(() => setPublishOpen(false), []);
  const [pickTarget, setPickTarget] = useState<{ day: number; id: string } | null>(null);
  const cloudId = trip.cloud?.id ?? null;
  const { toastMsg, toast, dismiss } = usePlannerToast();
  const { share, viewCode, setViewCode } = useShareLink(trip, country.name, role, toast);
  const safeDay = Math.min(day, trip.days.length - 1);

  const { rateText, byDate, rainyDay } = usePlannerInfo(trip, country.currencyCode);

  /* 일정 바꾸기: 바꿀 때마다 되돌리기 기록을 남긴다 (opts.undo가 있으면 알림에 [되돌리기]) */
  const [history] = useState(createUndoHistory);
  const update = (fn: (t: Trip) => Trip, opts: ChangeOpts = {}) => {
    if (peek) { toast("예전 일정을 보는 중이에요. [지금 일정으로]를 누르면 고칠 수 있어요"); return; }
    if (viewer) { toast("보기만 할 수 있는 일정이에요"); return; }
    commit(fn, opts);
  };
  const commit = (fn: (t: Trip) => Trip, opts: ChangeOpts = {}) => {
    const step: { id: number | null } = { id: null };
    tripStore.update((t) => {
      const next = fn(t);
      step.id = history.record(t, next, opts.group);
      return next;
    });
    const id = step.id;
    if (opts.undo && id !== null) {
      toast(opts.undo, { label: "되돌리기", run: () => tripStore.update((t) => history.revert(id, t) ?? t) });
    }
  };
  const updatePlaces = (fn: (places: Place[]) => Place[], opts?: ChangeOpts) =>
    update((t) => ({ ...t, days: t.days.map((d, i) => (i === safeDay ? { ...d, places: fn(d.places) } : d)) }), opts);
  /** 다른 일정으로 바꿀 때: 앞 일정의 되돌리기 기록은 버린다 */
  const replaceTrip = (t: Trip) => { history.clear(); setPeek(null); tripStore.set(t); };

  /* 최근 활동의 [이때 보기] → 예전 일정 보기 → 되돌리기 */
  const [restoreOpen, setRestoreOpen] = useState(false);
  async function openPeek(versionId: number) {
    if (!saved.cloud) return;
    const tripId = saved.cloud.id;
    try {
      const version = await getVersion(versionId);
      setPeek({ tripId, version });
      setTab("plan");
      setDay(0);
      setMapDay("all");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      toast("그때의 일정을 불러오지 못했어요");
    }
  }
  function restorePeek() {
    if (!peek) return;
    const label = `${whenLabel(peek.version.createdAt)} 일정으로 되돌렸어요`;
    const data = peek.version.data;
    setRestoreOpen(false);
    setPeek(null);
    noteActivity(label);
    // 지금 일정 → 그때 일정. 되돌린 것도 한 번의 변경이라 [되돌리기]·Ctrl+Z로 다시 돌아올 수 있다
    commit((t) => applyChange(t, contentOf(t), data), { undo: label });
  }
  // 저장 연결이 다른 일정으로 바뀌면(다른 기기에서 고른 일정 등) 기록을 버린다. 처음 저장되어 id가 생길 때는 그대로
  const lastCloud = useRef(cloudId);
  useEffect(() => {
    if (lastCloud.current && cloudId !== lastCloud.current) history.clear();
    lastCloud.current = cloudId;
  }, [cloudId, history]);
  // 주소에 지금 일정을 적어 둔다 (/trip/?id=…): 새로 고침 · 즐겨찾기 · 뒤로 가기에도 같은 일정이 열리게
  // 아직 저장 전인 새 일정이면 예전 일정의 id를 지운다
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (!cloudId && !q.has("id")) return;
    const want = cloudId ? `${window.location.pathname}?id=${encodeURIComponent(cloudId)}` : window.location.pathname;
    if (window.location.pathname + window.location.search !== want) window.history.replaceState(window.history.state, "", want);
  }, [cloudId]);

  useUndoKeys(!viewer && tab === "plan", history, toast);

  function applySetup(r: SetupResult) {
    const n = nightsBetween(r.start, r.end);
    const placeChanged = r.country.slug !== trip.country || r.city !== trip.city;
    if (placeChanged) {
      replaceTrip(withDatesUnset(createTrip(r.country, r.city, r.center, r.start, r.end), r.datesUnset));
      setMapDay("all");
    } else {
      update((t) => {
        const days = t.days.slice(0, n + 1);
        while (days.length < n + 1) days.push({ places: [] });
        // 줄어든 일정의 새 마지막 날은 밤이 없으므로 숙소를 뺀다
        const { stay: _, ...last } = days[n]; // eslint-disable-line @typescript-eslint/no-unused-vars
        days[n] = last;
        return withDatesUnset({ ...t, start: r.start, end: r.end, days }, r.datesUnset);
      });
    }
    setDay((d) => Math.min(d, n));
    setSetupOpen(false);
    toast(`${r.city || r.country.name} 여행 · ${r.datesUnset ? "날짜 미정 · " : ""}${n}박 ${n + 1}일로 설정했습니다${r.approxName ? ` (가장 가까운 결과: ${r.approxName})` : ""}`);
  }

  /** 여행 설정 열기: 일정표 아래쪽에서 눌러도 보이도록 설정 칸으로 스크롤 */
  function openSetup() {
    setSetupOpen(true);
    requestAnimationFrame(() => document.querySelector(".setup")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  function addDay() {
    update((t) => ({ ...t, end: addDays(t.end, 1), days: [...t.days, { places: [] }] }));
    setDay(trip.days.length);
    if (mapDay !== "all") setMapDay(trip.days.length);
  }

  function removeDay(i: number) {
    if (trip.days.length < 2) return toast("여행은 최소 하루가 필요합니다");
    // 묻지 않고 지운 뒤 알림의 [되돌리기]·Ctrl+Z로 되살릴 수 있게 한다
    const n = trip.days[i].places.length;
    const label = `${i + 1}일차`;
    update((t) => {
      const days = t.days.filter((_, j) => j !== i);
      const { stay: _, ...last } = days[days.length - 1]; // eslint-disable-line @typescript-eslint/no-unused-vars
      return { ...t, end: addDays(t.end, -1), days: [...days.slice(0, -1), last] };
    }, { undo: `${label}를 삭제했어요${n ? ` (장소 ${n}곳)` : ""}` });
    const next = Math.min(i, trip.days.length - 2);
    setDay(next);
    if (mapDay !== "all") setMapDay(next);
  }

  function onPicked(p: LatLng) {
    if (!pickTarget) return;
    update((t) => ({
      ...t,
      days: t.days.map((d, i) => (i !== pickTarget.day ? d : {
        ...d,
        places: d.places.map((x) => (x.id === pickTarget.id ? { ...x, location: p } : x)),
        ...(d.stay?.id === pickTarget.id ? { stay: { ...d.stay, location: p } } : {}),
      })),
    }));
    setPickTarget(null);
    toast("위치를 지정했습니다");
  }

  const a = dateParts(trip.start);
  const b = dateParts(trip.end);
  const nights = nightsBetween(trip.start, trip.end);
  const totalPlaces = trip.days.reduce((s, d) => s + d.places.length, 0);

  // 추천 동선이 없는 나라의 빈 일정: 쓰는 법을 보여 주는 예시 일정(도쿄)
  const japan = countryOf("japan");
  const sampleCta = japan ? (
    <div className="sample-cta">
      <span>어떻게 쓰는지 보고 싶다면 예시 일정(도쿄 3박 4일)을 불러와 보세요.</span>
      <button className="btn" type="button" onClick={() => { replaceTrip(sampleTrip(japan)); setDay(0); setMapDay("all"); }}>
        예시 일정 보기
      </button>
    </div>
  ) : null;

  /** 빈 일정에 추천 동선 채우기 (되돌리기는 채우기 전 일정으로) */
  function startFromPost(p: Post) {
    update((t) => fillTripFromPost(t, p), { undo: `추천 동선 ${p.placeCount}곳을 넣었어요` });
    setDay(0);
    setMapDay("all");
  }

  return (
    <>
    {/* 예전 일정 보기: 헤더 아래 얇은 흰 띠 (스크롤해도 따라온다). 바뀐 장소는 일정표 안에 표시 */}
    {peek && (
      <div className="peekbar" role="region" aria-label="예전 일정 보기">
        <div className="peekbar__in">
          <b>{whenLabel(peek.version.createdAt)}의 일정</b>
          <button className="btn btn--quiet" type="button" onClick={() => setPeek(null)}>지금 일정으로</button>
          {role !== "viewer" && (
            <button className="btn btn--pri" type="button" onClick={() => setRestoreOpen(true)}>이 시점으로 되돌리기</button>
          )}
        </div>
      </div>
    )}
    <div className={viewer ? "wrap is-viewer" : "wrap"}>
      <div className="hd">
        <div className="hd__main">
          {/* 어떤 여행을 보는지 고르기: 제목 바로 위 */}
          {auth.status === "in" && (
            <div className="mytrips"><Link className="trip-switch" href="/trips/?all">내 여행 목록</Link></div>
          )}
          <h1>
            {/* eslint-disable-next-line @next/next/no-img-element -- 작은 외부 국기 이미지 */}
            <img className="fl" style={{ height: ".7em" }} src={flagUrl(country.countryCode)} alt="" />
            <TripTitle
              name={tripName(trip, country.name)}
              auto={tripName({ city: trip.city }, country.name)}
              canEdit={!viewer}
              onRename={(title) => {
                update((t) => ({ ...t, title: title || undefined }));
                toast(title ? "여행 이름을 바꿨어요" : "여행 이름을 기본 이름으로 되돌렸어요");
              }}
            />
          </h1>
          {/* 이 여행의 날짜·도시 고치기: 날짜 줄 끝 */}
          <p className="hd__meta">
            {trip.datesUnset ? <>날짜 미정 · {nights}박 {nights + 1}일</> : <>{a.y}.{a.m}.{a.d} ({a.w}) – {b.m}.{b.d} ({b.w}) · {nights}박 {nights + 1}일</>}
            {trip.datesUnset && !viewer ? (
              <button type="button" className="date-cta" onClick={openSetup}>날짜 정하기</button>
            ) : !viewer && (
              <button type="button" className="hd__set" aria-expanded={setupOpen} onClick={() => setSetupOpen((o) => !o)}>여행 설정</button>
            )}
          </p>
          <SyncBadge />
          {notice && <p className="collab-notice" role="status">{notice}</p>}
          {role === "viewer" && <p className="viewer-note">보기만 할 수 있는 일정이에요. 준비물은 내 것만 따로 챙길 수 있어요.</p>}
        </div>
        {/* 다른 사람에게 보여 주기: 링크 공유만 진하게 (예전 일정을 보는 동안에는 숨긴다) */}
        <div className="hd__share" role="group" aria-label="공유" hidden={peek !== null}>
          {auth.status === "in" && (
            <button
              className="btn btn--quiet"
              type="button"
              onClick={() => setCollabOpen(true)}
              disabled={!trip.cloud}
              title={!trip.cloud ? "장소를 담아 저장하면 함께 짤 수 있어요" : undefined}
            >
              {role === "owner" ? "함께 짜기" : "함께 짜는 사람"}
            </button>
          )}
          {auth.status === "in" && (
            <button
              className="btn btn--quiet"
              type="button"
              onClick={() => setPublishOpen(true)}
              disabled={totalPlaces === 0}
              title={totalPlaces === 0 ? "장소를 담으면 올릴 수 있어요" : undefined}
            >
              게시판에 올리기
            </button>
          )}
          <button className="btn btn--pri" type="button" onClick={share}><Icon name="link" />링크 공유</button>
        </div>
      </div>

      {publishOpen && <PublishDialog trip={trip} countryName={country.name} onClose={closePublish} />}
      {collabOpen && trip.cloud && auth.status === "in" && (
        <CollabDialog
          trip={trip}
          meId={auth.me.id}
          onClose={closeCollab}
          onLeft={() => { setCollabOpen(false); replaceTrip(defaultTrip(country)); setDay(0); toast("일정에서 나왔어요"); }}
          toast={toast}
          viewCode={viewCode}
          onViewCode={setViewCode}
        />
      )}

      {setupOpen && <TripSetup trip={trip} countries={countries} onApply={applySetup} onCancel={() => setSetupOpen(false)} />}

      {/* 빈 일정: 그 나라 추천 동선이 있으면 그걸로 시작하게, 없으면 예시 일정 안내 */}
      {totalPlaces === 0 && !setupOpen && !viewer && (
        <StarterRoute trip={trip} countryName={country.name} onApply={startFromPost} fallback={sampleCta} />
      )}

      {restoreOpen && peek && (
        <RestoreDialog when={whenLabel(peek.version.createdAt)} diff={diff!} onConfirm={restorePeek} onClose={() => setRestoreOpen(false)} />
      )}

      <div className="seg" role="tablist" aria-label="내 여행" hidden={peek !== null}>
        <button role="tab" aria-selected={tab === "plan"} onClick={() => setTab("plan")}>일정표</button>
        <button role="tab" aria-selected={tab === "check"} onClick={() => setTab("check")}>체크리스트</button>
      </div>

      {tab === "plan" ? (
        <section className="grid">
          <TripMap
            days={trip.days}
            mapDay={mapDay}
            onMapDayChange={(d) => { setMapDay(d); if (d !== "all") setDay(d); }}
            center={trip.center}
            onPick={pickTarget ? onPicked : undefined}
          />
          <Itinerary
            trip={trip}
            countryCode={country.countryCode}
            day={safeDay}
            onDayChange={(i) => { setDay(i); if (mapDay !== "all") setMapDay(i); }}
            forecast={byDate}
            onAddDay={addDay}
            onRemoveDay={removeDay}
            updatePlaces={updatePlaces}
            updateTrip={update}
            onPickRequest={(id) => {
              setPickTarget({ day: safeDay, id });
              document.querySelector(".trip-map")?.scrollIntoView({ behavior: "smooth", block: "center" });
              toast("지도에서 위치를 선택하세요");
            }}
            onOpenSetup={openSetup}
            toast={toast}
            marks={diff ?? undefined}
          />
          <aside className="side">
            <div className="card">
              <h3>여행 한눈에</h3>
              <div className="kv">
                <div><span>통화</span><b>{country.currencyName} ({country.currencyCode})</b></div>
                <div><span>환율</span><b>{rateText}</b></div>
                <div><span>비자</span><b>{country.visa || "-"}</b></div>
                <div><span>등록한 장소</span><b>{totalPlaces}곳</b></div>
              </div>
            </div>
            {trip.cloud && (
              <ActivityPanel
                tripId={trip.cloud.id}
                meId={auth.status === "in" ? auth.me.id : undefined}
                peeking={peek?.version.id}
                onPeek={openPeek}
                now={contentOf(saved)}
                canEdit={role !== "viewer"}
                onPutBack={(r) => {
                  if (peek) setPeek(null); // 예전 일정을 보던 중이면 지금 일정으로 돌아와서 넣는다
                  commit((t) => putBack(t, r), { undo: `${eul(r.place.name)} 다시 넣었어요` });
                }}
              />
            )}
          </aside>
        </section>
      ) : (
        <ChecklistPanel
          checklist={trip.checklist}
          onChange={(checklist) => tripStore.update((t) => ({ ...t, checklist }))}
          countryName={country.name}
          rainyDay={rainyDay}
        />
      )}

      <PlannerToast msg={toastMsg} onDismiss={dismiss} />
    </div>
    </>
  );
}
