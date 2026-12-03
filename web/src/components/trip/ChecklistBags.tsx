"use client";

import { useState, type FormEvent } from "react";
import { useDroppable } from "@dnd-kit/core";
import { Icon } from "@/components/ui/Icon";

/** 끌어서 옮기기용 가방 탭 id */
export const bagId = (b: string) => `b:${b}`;

export function BagTab({ name, selected, dragging, keyboard, done, total, onClick }: {
  name: string; selected: boolean; dragging: boolean; keyboard: boolean; done: number; total: number; onClick: () => void;
}) {
  // 키보드로 옮길 때는 방향키가 가방 탭으로 튀지 않게 탭을 놓을 곳에서 뺀다
  const { setNodeRef, isOver } = useDroppable({ id: bagId(name), disabled: keyboard });
  return (
    <button ref={setNodeRef} className={`bag${dragging && !selected ? " bag--drop" : ""}${isOver && !selected ? " bag--over" : ""}`} role="tab" aria-selected={selected} onClick={onClick}>
      {name}<em>{done}/{total}</em>
    </button>
  );
}

/** 가방 탭 줄 끝 "+ 가방 추가": 누르면 그 자리에서 이름 입력. 엔터로 만들고, Esc나 빈 채로 바깥을 누르면 닫힘 */
export function BagAdd({ onAdd }: { onAdd: (name: string) => boolean }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  if (!open) {
    return (
      <button type="button" className="bag bag--add" onClick={() => setOpen(true)}>
        <Icon name="plus" />가방 추가
      </button>
    );
  }
  const close = () => { setValue(""); setOpen(false); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const name = value.trim();
    if (!name) { close(); return; }
    if (onAdd(name)) close();
  };
  return (
    <form className="bag__addform" onSubmit={submit}>
      <input
        autoFocus
        value={value}
        maxLength={20}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Escape") close(); }}
        onBlur={() => { if (!value.trim()) close(); }}
        placeholder="새 가방 이름 (예: 배낭)"
        aria-label="새 가방 이름"
        autoComplete="off"
      />
      <button className="btn btn--pri" type="submit">만들기</button>
    </form>
  );
}
