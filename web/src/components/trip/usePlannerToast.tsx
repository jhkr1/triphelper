"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** 알림 안의 버튼 (예: 되돌리기) */
export interface ToastAction { label: string; run: () => void }

interface ToastMsg { text: string; n: number; action?: ToastAction }

/** 플래너 아래쪽 알림. action이 있으면 누를 시간을 주려고 더 오래 보인다 */
export function usePlannerToast() {
  const [toastMsg, setToastMsg] = useState<ToastMsg | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const toast = useCallback((text: string, action?: ToastAction) => {
    setToastMsg((t) => ({ text, n: (t?.n ?? 0) + 1, ...(action ? { action } : {}) }));
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), action ? 8000 : 2000);
  }, [setToastMsg]); // setToastMsg는 바뀌지 않지만 React Compiler가 의존성으로 보므로 적어 둔다
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);
  const dismiss = useCallback(() => setToastMsg(null), []);
  return { toastMsg, toast, dismiss };
}

export function PlannerToast({ msg, onDismiss }: { msg: ToastMsg | null; onDismiss: () => void }) {
  return (
    <div className={`toast${msg ? " on" : ""}${msg?.action ? " toast--act" : ""}`} role="status" aria-live="polite">
      {msg?.text}
      {msg?.action && (
        <button type="button" onClick={() => { msg.action!.run(); onDismiss(); }}>{msg.action.label}</button>
      )}
    </div>
  );
}
