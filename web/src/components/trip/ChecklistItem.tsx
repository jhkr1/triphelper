"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Icon } from "@/components/ui/Icon";

export const itemId = (x: string) => `i:${x}`;

interface Props {
  name: string;
  done: boolean;
  onToggle: (on: boolean) => void;
  onRemove: () => void;
  /** 다른 준비물이 이미 쓰는 이름인지 */
  taken: (n: string) => boolean;
  onRename: (to: string) => void;
}

/** 준비물 한 줄: 박스를 누르면 체크, 이름을 누르면 그 자리에서 고치기, x는 삭제 */
export function ChecklistItem({ name, done, onToggle, onRemove, taken, onRename }: Props) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: itemId(name) });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const [err, setErr] = useState("");

  const close = () => { setEditing(false); setErr(""); };
  const save = () => {
    const to = draft.trim();
    if (!to || to === name) { close(); return; }
    if (taken(to)) { setErr("이미 목록에 있어요"); return; }
    onRename(to);
    close();
  };

  return (
    <li ref={setNodeRef} className={isDragging ? "is-ghost" : undefined} style={{ transform: CSS.Translate.toString(transform), transition }}>
      <span ref={setActivatorNodeRef} className="chk__grip" {...attributes} {...listeners} aria-label={`${name} 옮기기 · 스페이스로 들어서 방향키로 옮기기`}>
        <Icon name="grip" />
      </span>
      <div className={`chk__row${done ? " is-done" : ""}${editing ? " is-editing" : ""}`}>
        <label className="chk__box">
          <input type="checkbox" checked={done} onChange={(e) => onToggle(e.target.checked)} aria-label={`${name} 챙김`} />
        </label>
        {editing ? (
          <>
            <input
              autoFocus
              className="chk__input"
              value={draft}
              maxLength={40}
              aria-label={`${name} 이름 고치기`}
              autoComplete="off"
              onChange={(e) => { setDraft(e.target.value); setErr(""); }}
              onKeyDown={(e) => {
                if (e.key === "Enter") { e.preventDefault(); save(); }
                if (e.key === "Escape") { setDraft(name); close(); }
              }}
              onBlur={save}
            />
            {err && <small className="chk__err" role="alert">{err}</small>}
          </>
        ) : (
          <button type="button" className="chk__name" title="눌러서 이름 고치기" aria-label={`${name} 이름 고치기`} onClick={() => { setDraft(name); setEditing(true); }}>
            {name}
          </button>
        )}
        {!editing && (
          <button type="button" className="del" aria-label={`${name} 삭제`} onClick={onRemove}>
            <Icon name="x" />
          </button>
        )}
      </div>
    </li>
  );
}
