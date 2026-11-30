"use client";

import { Fragment, useRef, useState } from "react";
import {
  DndContext, DragOverlay, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors,
  type DragEndEvent, type DragOverEvent, type DragStartEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, horizontalListSortingStrategy, rectSortingStrategy, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Icon } from "@/components/ui/Icon";
import { dayColor } from "@/components/trip/TripMap";
import { TimePicker } from "@/components/trip/TimePicker";
import { PlacePhoto } from "@/components/trip/PlacePhoto";
import { Leg } from "@/components/trip/Leg";
import { NearbyPanel, loadNearby, nearCache, nearKey } from "@/components/trip/NearbyPanel";
import { BasketItem, DayTab, DropZone, FoldScroll, SortableStop, TAB_PREFIX, ZONE_ID, collision, followFinger, type FoldAnchor, type Zone } from "@/components/trip/itinerary-dnd";
import { MemoEditor, MissingLocation } from "@/components/trip/PlaceInputs";
import { StayRow } from "@/components/trip/StayRow";
import { AddPlaceForm } from "@/components/trip/AddPlaceForm";
import { TidyPreview, useTidy } from "@/components/trip/TidyPreview";
import { dayLabel, dateParts, forecastGap, newId, sortByTime, addDays, addHours, nextSlot, insertAt, setStay, setStayMemo, setStayLocation, sameStay } from "@/lib/trip-model";
import type { NearbyPlace } from "@/lib/places";
import { walkingMinutes } from "@/lib/geo";
import { weatherIcon, type DailyForecast } from "@/lib/weather";
import { canReorder } from "@/lib/route-order";
import type { Place, Trip } from "@/types/trip";
import type { ChangeOpts } from "@/lib/trip-undo";
import { eul } from "@/lib/trip-merge";
import type { VersionDiff } from "@/lib/trip-versions";

interface Props {
  trip: Trip;
  countryCode: string;
  day: number;
  onDayChange: (i: number) => void;
  forecast: Record<string, DailyForecast>;
  onAddDay: () => void;
  onRemoveDay: (i: number) => void;
  /** 선택한 날의 장소 목록 바꾸기 */
  updatePlaces: (fn: (places: Place[]) => Place[], opts?: ChangeOpts) => void;
  /** 일정 전체 바꾸기 (여행지 바구니·다른 날로 옮길 때) */
  updateTrip: (fn: (trip: Trip) => Trip, opts?: ChangeOpts) => void;
  onPickRequest: (placeId: string) => void;
  /** 여행 설정(날짜) 열기 */
  onOpenSetup: () => void;
  toast: (msg: string) => void;
  /** 예전 일정을 볼 때: 지금과 다른 장소 표시 */
  marks?: VersionDiff;
}

/* ───────── 일정표 ───────── */

export function Itinerary({ trip, countryCode, day, onDayChange, forecast, onAddDay, onRemoveDay, updatePlaces, updateTrip, onPickRequest, onOpenSetup, toast, marks }: Props) {
  const places = trip.days[day]?.places ?? [];
  const basket = trip.basket ?? [];
  const w = forecast[addDays(trip.start, day)];
  const [openNear, setOpenNear] = useState<string | null>(null);
  const [, setNearTick] = useState(0);
  const refreshNear = () => setNearTick((n) => n + 1);
  const inTrip = new Set([...basket, ...trip.days.flatMap((d) => d.places)].flatMap((p) => [p.name, p.wiki].filter((x): x is string => Boolean(x))));
  // 숙소: 이날 밤(마지막 날은 없음) · 전날 밤 숙소(아침 출발지)
  const hasNight = day < trip.days.length - 1;
  const stay = hasNight ? trip.days[day]?.stay : undefined;
  const prevStay = trip.days[day - 1]?.stay;
  const [memoOpen, setMemoOpen] = useState<string | null>(null);
  const saveMemo = (id: string, memo: string) =>
    updatePlaces((list) => list.map((x) => (x.id === id ? { ...x, memo: memo || undefined } : x)));

  function putStay(s: Omit<Place, "id">) {
    let filled = 0;
    updateTrip((t) => { const r = setStay(t, day, s); filled = r.filled; return r.trip; });
    if (filled) toast(`${day + 2}${filled > 1 ? `~${day + 1 + filled}` : ""}일차 밤도 같은 숙소로 넣었습니다`);
  }

  // 장소 추가
  // 직접 고르기 전에는 그날 마지막 일정 1시간 뒤를 제안한다
  const [timeOverride, setTimeOverride] = useState<string | null>(null);
  const time = timeOverride ?? nextSlot(places);
  /** 근처 추천: 기준 장소 바로 다음 자리에 넣는다 (시간은 그 사이로 맞춤) */
  function takeNearby(from: Place, x: NearbyPlace) {
    const place: Place = {
      id: newId(), time: addHours(from.time, 1), name: x.name, category: "명소", memo: `${from.name}에서 도보 약 ${walkingMinutes(x.meters)}분`,
      location: x.location, ...(x.wiki ? { wiki: x.wiki } : { image: x.image }),
    };
    updatePlaces((list) => insertAt(list, place, list.findIndex((p) => p.id === from.id) + 1));
    toast(`${x.name}을(를) ${from.name} 다음에 담았습니다`);
  }

  function toggleNear(p: Place) {
    const key = nearKey(p);
    setOpenNear((cur) => (cur === key ? null : key));
    loadNearby(p, inTrip, refreshNear);
  }

  /* 끌어서 옮기기: 끄는 동안에는 화면용 사본(drag)을 움직이고, 놓을 때 한 번에 저장한다 */
  const [drag, setDrag] = useState<{ id: string; basket: Place[]; day: Place[]; keyboard?: boolean; touch?: boolean } | null>(null);
  const view = { basket: drag?.basket ?? basket, day: drag?.day ?? places };
  // 휴대폰(터치)으로 끄는 동안에는 일정을 한 줄로 접는다 (FoldScroll)
  const folded = Boolean(drag?.touch);
  const listRef = useRef<HTMLOListElement>(null);
  const foldAnchor = useRef<FoldAnchor | null>(null);
  const rememberDrop = (r: { top: number; height: number } | null | undefined) => {
    if (foldAnchor.current && r) foldAnchor.current.dropY = r.top + r.height / 2;
  };
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 220, tolerance: 6 } }), // 휴대폰: 길게 누르면 집기 (그냥 밀면 스크롤)
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const zoneOf = (id: string, lists: { basket: Place[]; day: Place[] }): Zone | null =>
    id === ZONE_ID.basket ? "basket" : id === ZONE_ID.day ? "day"
      : lists.basket.some((p) => p.id === id) ? "basket" : lists.day.some((p) => p.id === id) ? "day" : null;
  const dragged = drag ? [...basket, ...places].find((p) => p.id === drag.id) : undefined;

  /* Day 탭 끌기: 날짜는 그대로, 그날의 장소들이 통째로 자리를 바꾼다. 숙소는 날짜(밤)에 남는다 */
  const [tabDrag, setTabDrag] = useState<number | null>(null);
  const tabIds = trip.days.map((_, i) => `${TAB_PREFIX}${i}`);

  function moveDay(from: number, to: number) {
    if (from === to) return;
    const order = arrayMove(trip.days.map((_, i) => i), from, to);
    updateTrip((t) => ({ ...t, days: t.days.map((d, i) => ({ ...d, places: t.days[order[i]].places })) }),
      { undo: `${from + 1}일차 일정을 ${to + 1}일차로 옮겼어요` });
    onDayChange(order.indexOf(day)); // 보고 있던 날의 일정을 따라간다
  }

  function onDragStart(e: DragStartEvent) {
    if (String(e.active.id).startsWith(TAB_PREFIX)) { setTabDrag(Number(String(e.active.id).slice(TAB_PREFIX.length))); return; }
    const finger = typeof TouchEvent !== "undefined" && e.activatorEvent instanceof TouchEvent ? e.activatorEvent.touches[0] : undefined;
    const touch = Boolean(finger);
    foldAnchor.current = finger ? { id: String(e.active.id), y: finger.clientY } : null;
    setDrag({ id: String(e.active.id), basket, day: places, keyboard: e.activatorEvent instanceof KeyboardEvent, touch });
  }

  // 다른 목록 위로 넘어가면 그 자리로 미리 옮겨서 보여 준다
  function onDragOver({ active, over }: DragOverEvent) {
    if (!drag || !over || String(over.id).startsWith(TAB_PREFIX)) return;
    const from = zoneOf(String(active.id), drag), to = zoneOf(String(over.id), drag);
    if (!from || !to || from === to) return;
    const item = drag[from].find((p) => p.id === active.id);
    if (!item) return;
    const target = drag[to];
    const found = target.findIndex((p) => p.id === over.id);
    // 카드의 아래쪽 절반에 있으면 그 카드 다음 자리로
    const r = active.rect.current.translated;
    const below = r != null && r.top + r.height / 2 > over.rect.top + over.rect.height / 2;
    const at = found < 0 ? target.length : found + (below ? 1 : 0);
    setDrag({ ...drag, [from]: drag[from].filter((p) => p.id !== active.id), [to]: [...target.slice(0, at), item, ...target.slice(at)] });
  }

  function onDragEnd({ active, over }: DragEndEvent) {
    if (tabDrag !== null) {
      setTabDrag(null);
      if (over && String(over.id).startsWith(TAB_PREFIX)) moveDay(tabDrag, Number(String(over.id).slice(TAB_PREFIX.length)));
      return;
    }
    const d = drag;
    rememberDrop(active.rect.current.translated);
    setDrag(null);
    if (!d || !over) return;
    const id = String(active.id), overId = String(over.id);
    const item = [...basket, ...places].find((p) => p.id === id);
    if (!item) return;

    // Day 탭에 놓기 → 그날 마지막으로
    if (overId.startsWith(TAB_PREFIX)) {
      const target = Number(overId.slice(TAB_PREFIX.length));
      if (target === day && places.some((p) => p.id === id)) return;
      updateTrip((t) => ({
        ...t,
        basket: (t.basket ?? []).filter((p) => p.id !== id),
        days: t.days.map((x, i) => {
          const rest = x.places.filter((p) => p.id !== id);
          return i === target ? { ...x, places: insertAt(rest, { ...item, time: "" }, rest.length) } : i === day ? { ...x, places: rest } : x;
        }),
      }));
      toast(`${item.name}을(를) ${target + 1}일차로 옮겼습니다`);
      return;
    }

    // 여행지 바구니/오늘 일정 안에서 자리 정하기
    const zone = zoneOf(overId, d);
    if (!zone) return;
    let list = d[zone];
    // 끄는 동안 화면에 보이던 자리(정렬 미리보기) 그대로 확정
    const fromIdx = list.findIndex((p) => p.id === id), toIdx = list.findIndex((p) => p.id === overId);
    if (fromIdx >= 0 && toIdx >= 0 && fromIdx !== toIdx) list = arrayMove(list, fromIdx, toIdx);
    const finalBasket = zone === "basket" ? list : d.basket;
    let finalDay = zone === "day" ? list : d.day;
    const at = finalDay.findIndex((p) => p.id === id);
    if (at >= 0) finalDay = insertAt(finalDay, finalDay[at], at); // 놓은 자리에 맞게 시간 조정
    updateTrip((t) => ({ ...t, basket: finalBasket, days: t.days.map((x, i) => (i === day ? { ...x, places: finalDay } : x)) }));
  }

  const tidy = useTidy({ day, places, from: prevStay, to: stay, updatePlaces, toast });

  /** 여행지 바구니 항목을 이 날 마지막에 넣기 (끌기 어려울 때) */
  function placeFromBasket(p: Place) {
    updateTrip((t) => ({
      ...t,
      basket: (t.basket ?? []).filter((x) => x.id !== p.id),
      days: t.days.map((x, i) => (i === day ? { ...x, places: insertAt(x.places, { ...p, time: "" }, x.places.length) } : x)),
    }));
    toast(`${p.name}을(를) ${day + 1}일차에 넣었습니다`);
  }

  return (
    <div className="card">
      <DndContext
        sensors={sensors}
        collisionDetection={collision}
        modifiers={folded ? [followFinger] : undefined}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
        onDragCancel={(e) => { rememberDrop(e.active.rect.current.translated); setDrag(null); setTabDrag(null); }}
      >
      <FoldScroll folded={folded} listRef={listRef} anchor={foldAnchor} />
      <div className="days" role="tablist" aria-label="날짜">
        <SortableContext items={tabIds} strategy={horizontalListSortingStrategy}>
          {trip.days.map((_, i) => (
            <DayTab key={i} i={i} start={trip.datesUnset ? null : trip.start} selected={i === day} dropping={Boolean(drag) && !drag?.keyboard} keyboard={Boolean(drag?.keyboard)}
              canMove={trip.days.length > 1 && !drag} onClick={() => { setTimeOverride(null); onDayChange(i); }} />
          ))}
        </SortableContext>
        <button className="day day--add" type="button" onClick={onAddDay}>+ 날짜 추가</button>
      </div>

      <div className="daybar">
        {w ? (
          <span className="wx"><Icon name={weatherIcon(w.weatherCode)} /><b>{Math.round(w.tempMax)}° / {Math.round(w.tempMin)}° · 강수 {Math.round(w.rainChance)}%</b></span>
        ) : (
          trip.datesUnset ? (
            <button type="button" className="wx wx--cta" onClick={onOpenSetup}>
              날짜를 정하면 날씨 예보를 보여 드려요<span className="wx__go">날짜 정하기 ›</span>
            </button>
          ) : (
            <span className="wx muted">{(() => {
              const gap = forecastGap(addDays(trip.start, day));
              if (gap.kind === "past") return "지난 날짜는 날씨 예보가 없어요";
              if (gap.kind === "soon") return "날씨 예보를 불러오는 중…";
              const f = dateParts(gap.from);
              return `이날 날씨 예보는 ${f.m}.${f.d}(${f.w})부터 볼 수 있어요`;
            })()}</span>
          )
        )}
        {canReorder(places) && (
          <button type="button" className="tidy-btn" aria-expanded={Boolean(tidy.preview)} onClick={() => (tidy.preview ? tidy.close() : tidy.open())}>
            가까운 순으로 정리
          </button>
        )}
        <button type="button" className="day-del" disabled={trip.days.length < 2} onClick={() => onRemoveDay(day)}>
          이 날 삭제
        </button>
      </div>

      {tidy.preview && (
        <TidyPreview preview={tidy.preview} places={places} withStay={Boolean(prevStay || stay)} onCancel={tidy.close} onApply={tidy.apply} />
      )}

      <DropZone zone="basket" className="basket">
        <div className="basket__hd">
          <b>여행지 바구니</b>
          {view.basket.length > 0 && <span className="basket__n">{view.basket.length}</span>}
          <small>
            {drag && !basket.some((p) => p.id === drag.id) ? "여기에 놓으면 일정에서 빼서 보관합니다"
              : view.basket.length ? "끌어서 원하는 날·자리에 놓으세요 (휴대폰은 길게 눌러서)"
              : "나라 페이지에서 ‘일정에 담기’를 누르면 여기 모입니다"}
          </small>
        </div>
        {(view.basket.length > 0 || (drag && basket.length > 0)) && (
          <SortableContext items={view.basket.map((p) => p.id)} strategy={rectSortingStrategy}>
            <ul className="basket__list">
              {view.basket.map((p) => (
                <BasketItem
                  key={p.id}
                  place={p}
                  dayNo={day + 1}
                  onPlace={() => placeFromBasket(p)}
                  onRemove={() => updateTrip((t) => ({ ...t, basket: (t.basket ?? []).filter((x) => x.id !== p.id) }),
                    { undo: `${eul(p.name)} 여행지 바구니에서 뺐어요` })}
                />
              ))}
            </ul>
          </SortableContext>
        )}
      </DropZone>

      <DropZone zone="day" className="tl-zone">
      <SortableContext items={view.day.map((p) => p.id)} strategy={verticalListSortingStrategy}>
      <ol ref={listRef} className={`tl${view.day.length === 0 ? " tl--empty" : ""}${folded ? " tl--fold" : ""}`} style={{ "--dc": dayColor(day) } as React.CSSProperties}>
        {prevStay && (
          <li className="stay stay--from">
            <span className="stay__ic" aria-hidden="true"><Icon name="bed" /></span>
            <div className="stay__body">
              <small>숙소에서 출발</small><b>{prevStay.name}</b>
              {/* 체크아웃하는 날 아침: 체크아웃 시간·짐 보관을 바로 보게 */}
              {prevStay.memo && !sameStay(prevStay, stay) && <p className="stay__note">{prevStay.memo}</p>}
            </div>
          </li>
        )}
        {prevStay && view.day[0] && <Leg from={prevStay} to={view.day[0]} countryCode={countryCode} hidden={Boolean(drag)} />}
        {view.day.length === 0 && <li className="empty-trip">담은 장소가 없습니다. 여행지 바구니에서 끌어오거나 아래에서 추가하세요.</li>}
        {view.day.map((p, i) => {
          const key = nearKey(p);
          const open = Boolean(key) && openNear === key && !drag;
          const prev = view.day[i - 1];
          return (
            <Fragment key={p.id}>
            {/* 끄는 동안에는 자리만 지키고 숨긴다 (없애면 목록이 당겨져 놓을 자리가 커서 밑에서 밀려남) */}
            {prev && <Leg from={prev} to={p} countryCode={countryCode} hidden={Boolean(drag)} />}
            <SortableStop id={p.id} n={i + 1} color={dayColor(day)}>
              {(pointer) => (<>
              <div className="stop__body" {...pointer}>
                <PlacePhoto place={p} />
                <div className="stop__txt">
                  <div className="stop__time">
                    <TimePicker
                      variant="inline"
                      value={p.time}
                      label={`${p.name} 시간 변경`}
                      onChange={(v) => updatePlaces((list) => sortByTime(list.map((x) => (x.id === p.id ? { ...x, time: v } : x))))}
                    />
                  </div>
                  <div className="stop__name">
                    <span>{p.name}</span>
                    {p.category && <span className="tag">{p.category}</span>}
                    {marks?.back.has(p.id) && <span className="tag tag--back">지금은 빠짐</span>}
                    {marks?.moved.has(p.id) && <span className="tag tag--moved">지금은 {marks.moved.get(p.id)}</span>}
                  </div>
                  <div className="tags">
                    {p.duration && <span className="tag">{p.duration} 머묾</span>}
                    {!p.location && (
                      <MissingLocation
                        name={p.name}
                        center={trip.center}
                        onPickOnMap={() => onPickRequest(p.id)}
                        onSet={(loc) => updatePlaces((list) => list.map((x) => (x.id === p.id ? { ...x, location: loc } : x)))}
                        toast={toast}
                      />
                    )}
                  </div>
                  {memoOpen === p.id ? (
                    <MemoEditor place={p} onSave={(m) => saveMemo(p.id, m)} onClose={() => setMemoOpen(null)} />
                  ) : p.memo ? (
                    <button type="button" className="stop__memo" onClick={() => setMemoOpen(p.id)} aria-label={`${p.name} 메모 고치기: ${p.memo}`}>
                      {p.memo}
                    </button>
                  ) : null}
                  <div className="stop__acts">
                    {!p.memo && memoOpen !== p.id && (
                      <button type="button" className="memo-btn" onClick={() => setMemoOpen(p.id)}>
                        <Icon name="note" />메모
                      </button>
                    )}
                    {p.location && (
                      <button
                        type="button"
                        className="near-btn"
                        aria-expanded={open}
                        onClick={() => toggleNear(p)}
                        onPointerEnter={() => loadNearby(p, inTrip, refreshNear)} // 마우스를 올리면 미리 불러오기
                      >
                        근처 추천 여행지
                      </button>
                    )}
                  </div>
                </div>
              </div>
              <button className="icon-btn" type="button" aria-label={`${p.name} 삭제`} onClick={() => updatePlaces((list) => list.filter((x) => x.id !== p.id), { undo: `${eul(p.name)} 뺐어요` })}>
                <Icon name="x" />
              </button>
              {open && (
                <div className="near">
                  <NearbyPanel place={p} state={nearCache.get(key)} inTrip={inTrip} onTake={(x) => takeNearby(p, x)} />
                </div>
              )}
              </>)}
            </SortableStop>
            </Fragment>
          );
        })}
        {stay && view.day.length > 0 && <Leg from={view.day[view.day.length - 1]} to={stay} countryCode={countryCode} hidden={Boolean(drag)} />}
        {hasNight && (
          <StayRow
            key={day}
            stay={stay}
            dayNo={day + 1}
            countryCode={countryCode}
            center={trip.center}
            nearCity={Boolean(trip.city)}
            onSet={putStay}
            onMemo={(m) => updateTrip((t) => setStayMemo(t, day, m))}
            onLocate={(loc) => updateTrip((t) => setStayLocation(t, day, loc))}
            onRemove={() => updateTrip((t) => ({ ...t, days: t.days.map((d, i) => (i === day ? { places: d.places } : d)) }),
              { undo: `${day + 1}일차 밤 숙소를 뺐어요` })}
            onPickRequest={onPickRequest}
            toast={toast}
          />
        )}
      </ol>
      </SortableContext>
      </DropZone>

      <DragOverlay dropAnimation={null}>
        {tabDrag !== null && (
          <div className="day day--lift">
            <b>{tabDrag + 1}일차</b>{!trip.datesUnset && <span>{dayLabel(trip.start, tabDrag)}</span>}
          </div>
        )}
        {dragged && (
          <div className="drag-card">
            <Icon name="grip" />
            <b>{dragged.name}</b>
            {dragged.category && <span className="tag">{dragged.category}</span>}
          </div>
        )}
      </DragOverlay>
      </DndContext>

      <AddPlaceForm trip={trip} countryCode={countryCode} time={time} onTimeChange={setTimeOverride} updatePlaces={updatePlaces} toast={toast} />
    </div>
  );
}
