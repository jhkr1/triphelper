"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { closestCenter, pointerWithin, useDndContext, useDroppable, type CollisionDetection, type Modifier } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Icon } from "@/components/ui/Icon";
import { dayLabel } from "@/lib/trip-model";
import type { Place } from "@/types/trip";

/* ───────── 끌어서 옮기기 (여행지 바구니 ↔ 일정 ↔ 다른 날) ───────── */

export type Zone = "basket" | "day";
export const ZONE_ID: Record<Zone, string> = { basket: "c-basket", day: "c-day" };
export const TAB_PREFIX = "tab-";

/** Day 탭 위를 먼저, 그다음 장소 카드, 마지막으로 빈 목록 영역 순으로 놓을 곳을 정한다 */
export const collision: CollisionDetection = (args) => {
  // Day 탭을 끌 때는 탭끼리만 자리를 바꾼다
  if (String(args.active.id).startsWith(TAB_PREFIX)) {
    return closestCenter({ ...args, droppableContainers: args.droppableContainers.filter((c) => String(c.id).startsWith(TAB_PREFIX)) });
  }
  const hits = pointerWithin(args);
  if (!hits.length) return closestCenter(args);
  const tab = hits.find((h) => String(h.id).startsWith(TAB_PREFIX));
  if (tab) return [tab];
  const items = hits.filter((h) => !String(h.id).startsWith("c-"));
  if (!items.length) return hits;
  return closestCenter({ ...args, droppableContainers: args.droppableContainers.filter((c) => items.some((h) => h.id === c.id)) });
};

/** 휴대폰으로 끌 때: 끌리는 카드를 손가락 높이에 맞춘다 (일정이 접히면서 카드 자리가 바뀌어도 손가락 밑에 있게) */
export const followFinger: Modifier = ({ activatorEvent, draggingNodeRect, transform }) => {
  const t = typeof TouchEvent !== "undefined" && activatorEvent instanceof TouchEvent ? activatorEvent.touches[0] : undefined;
  if (!t || !draggingNodeRect) return transform;
  return { ...transform, y: transform.y + t.clientY - (draggingNodeRect.top + draggingNodeRect.height / 2) };
};

/**
 * Day 탭: 장소를 놓는 곳이면서, 탭 자체를 끌어 날짜 순서(그날 일정)를 바꿀 수 있다.
 * 탭 끌기는 마우스·터치만 (키보드 Enter/Space는 그대로 탭 선택)
 */
export function DayTab({ i, start, selected, dropping, keyboard, canMove, onClick }: {
  i: number; start: string | null; selected: boolean; dropping: boolean; keyboard: boolean; canMove: boolean; onClick: () => void;
}) {
  // 키보드로 장소를 옮길 때는 방향키가 Day 탭으로 튀지 않게 탭을 놓을 곳에서 뺀다
  const { setNodeRef, listeners, transform, transition, isDragging, isOver, active } = useSortable({
    id: `${TAB_PREFIX}${i}`, disabled: { draggable: !canMove, droppable: keyboard },
  });
  const { onKeyDown: _, ...pointer } = listeners ?? {}; // eslint-disable-line @typescript-eslint/no-unused-vars
  const placeOver = isOver && !String(active?.id ?? "").startsWith(TAB_PREFIX);
  return (
    <button ref={setNodeRef} {...pointer}
      className={`day${dropping ? " day--drop" : ""}${placeOver ? " day--over" : ""}${isDragging ? " day--ghost" : ""}`}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      role="tab" aria-selected={selected} onClick={onClick}>
      <b>{i + 1}일차</b>{start && <span>{dayLabel(start, i)}</span>}
    </button>
  );
}

export function DropZone({ zone, className, children }: { zone: Zone; className: string; children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id: ZONE_ID[zone] });
  return <div ref={setNodeRef} className={isOver ? `${className} is-over` : className}>{children}</div>;
}

export function BasketItem({ place, dayNo, onPlace, onRemove }: { place: Place; dayNo: number; onPlace: () => void; onRemove: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: place.id });
  return (
    <li
      ref={setNodeRef}
      className={isDragging ? "bk is-ghost" : "bk"}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      {...attributes}
      {...listeners}
      aria-label={`${place.name} (끌어서 일정에 놓기)`}
    >
      <Icon name="grip" className="bk__grip" />
      <span className="bk__name">{place.name}</span>
      <button type="button" className="bk__btn" onClick={onPlace} aria-label={`${place.name}을(를) ${dayNo}일차 마지막에 넣기`}>+ {dayNo}일차</button>
      <button type="button" className="bk__x" onClick={onRemove} aria-label={`${place.name} 여행지 바구니에서 빼기`}><Icon name="x" /></button>
    </li>
  );
}

/** 일정 카드: 카드 아무 곳이나 끌면(휴대폰은 길게 눌러) 옮겨지고, 번호 동그라미는 키보드로 옮길 때 쓰는 손잡이 */
export function SortableStop({ id, n, color, children }: { id: string; n: number; color: string; children: (bodyProps: Record<string, unknown>) => React.ReactNode }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id });
  const { onKeyDown, ...pointer } = (listeners ?? {}) as Record<string, (e: unknown) => void>;
  return (
    <li ref={setNodeRef} data-stop={id} className={isDragging ? "stop is-ghost" : "stop"} style={{ "--dc": color, transform: CSS.Translate.toString(transform), transition } as React.CSSProperties}>
      <button ref={setActivatorNodeRef} type="button" className="stop__n" {...attributes} onKeyDown={onKeyDown} aria-label={`${n}번째 장소 · 스페이스로 들어서 방향키로 옮기기`}>
        <i>{n}</i>
      </button>
      {children(pointer)}
    </li>
  );
}

/** 집을 때 손가락 높이, 놓을 때 끌던 카드의 높이 (화면 기준 px) */
export interface FoldAnchor { id: string; y: number; dropY?: number }

/**
 * 휴대폰으로 끄는 동안에는 그날 일정을 한 줄짜리로 접는다 (멀리 끌지 않아도 되게).
 * 접을 때: 집은 카드가 손가락 밑에 오게 스크롤을 맞추고, 놓을 자리 계산을 위해 위치를 다시 잰다.
 *   (끌리는 카드(DragOverlay)는 접힌 뒤의 카드 자리에서 출발하므로 접힌 카드에 맞추면 둘 다 손가락 밑에 온다)
 * 펼 때: 옮긴 카드가 손을 뗀 자리 근처에 보이게 맞추고 잠깐 강조한다.
 */
export function FoldScroll({ folded, listRef, anchor }: { folded: boolean; listRef: RefObject<HTMLOListElement | null>; anchor: RefObject<FoldAnchor | null> }) {
  const { measureDroppableContainers } = useDndContext();
  const was = useRef(false);
  useLayoutEffect(() => {
    if (folded === was.current) return;
    was.current = folded;
    const a = anchor.current;
    const find = () => (a ? Array.from(listRef.current?.querySelectorAll<HTMLElement>("[data-stop]") ?? []).find((n) => n.dataset.stop === a.id) : undefined);
    // html이 부드러운 스크롤이라 바로 옮기게 지정한다. 높이가 크게 바뀌는 동안은 브라우저의 스크롤 고정(scroll anchoring)도 끈다
    const root = document.documentElement;
    const jump = (dy: number) => window.scrollBy({ top: dy, behavior: "instant" });
    if (folded) {
      root.style.overflowAnchor = "none";
      const el = find();
      if (el && a) { const r = el.getBoundingClientRect(); jump(r.top + r.height / 2 - a.y); }
      measureDroppableContainers([]);
      return;
    }
    // 끌기가 끝나며 자리 옮김·변형이 풀린 다음 프레임에 잰다
    const raf = requestAnimationFrame(() => {
      root.style.overflowAnchor = "";
      const el = find();
      if (!el || !a) return;
      const t = getComputedStyle(el).transform; // 제자리로 돌아가는 움직임 중이면 그만큼 빼고 잰다
      const top = el.getBoundingClientRect().top - (t && t !== "none" ? new DOMMatrix(t).m42 : 0);
      jump(top - Math.max(72, (a.dropY ?? a.y) - 40));
      el.classList.remove("is-dropped");
      void el.offsetWidth; // 연달아 옮겨도 강조가 다시 보이게
      el.classList.add("is-dropped");
      el.addEventListener("animationend", () => el.classList.remove("is-dropped"), { once: true });
    });
    return () => { cancelAnimationFrame(raf); root.style.overflowAnchor = ""; };
  }, [folded, listRef, anchor, measureDroppableContainers]);
  return null;
}
