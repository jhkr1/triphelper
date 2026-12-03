"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { LoginGate } from "@/components/layout/LoginGate";
import { accountSummary, deleteMyAccount, type AccountSummary } from "@/lib/account";
import { friendlyError } from "@/lib/errors";
import { authStore } from "@/lib/supabase";

const CONFIRM_WORD = "탈퇴";

/** 회원 탈퇴: 지워지는 것을 숫자로 보여 주고, '탈퇴'를 직접 입력해야 버튼이 켜진다 */
export function DeleteAccount() {
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <section className="gate" aria-labelledby="bye-title">
        <h1 id="bye-title">탈퇴가 끝났어요</h1>
        <p>계정과 일정·글·댓글을 모두 지웠어요. 그동안 TripHelper를 써 주셔서 고마워요.</p>
        <Link className="btn btn--pri acct-del__home" href="/">처음 화면으로</Link>
      </section>
    );
  }
  return (
    <LoginGate title="로그인하고 탈퇴를 진행하세요" desc="본인 확인을 위해 탈퇴할 계정으로 로그인해야 해요.">
      <DeleteForm onDone={() => setDone(true)} />
    </LoginGate>
  );
}

function DeleteForm({ onDone }: { onDone: () => void }) {
  const auth = useSyncExternalStore(authStore.subscribe, authStore.getSnapshot, authStore.getServerSnapshot);
  const me = auth.status === "in" ? auth.me : null;
  const [summary, setSummary] = useState<AccountSummary | null>(null);
  const [loadErr, setLoadErr] = useState("");
  const [word, setWord] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    accountSummary().then(setSummary, (e) => setLoadErr(friendlyError(e, "지워질 내용을 불러오지 못했어요")));
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!me || word.trim() !== CONFIRM_WORD || busy) return;
    setBusy(true);
    setErr("");
    try {
      await deleteMyAccount(me.id);
      onDone();
    } catch (e) {
      setErr(friendlyError(e, "탈퇴하지 못했어요. 잠시 뒤 다시 시도해 주세요."));
      setBusy(false);
    }
  }

  const s = summary;
  return (
    <section className="card acct-del" aria-labelledby="acct-del-title">
      <h1 id="acct-del-title">회원 탈퇴</h1>
      <p className="acct-del__lead">
        <b>{me?.nickname ?? "여행자"}</b>님의 계정과 아래 내용이 바로 모두 지워지고, <b>되돌릴 수 없어요.</b>
      </p>

      <ul className="acct-del__list">
        <li>내 여행 일정 <b>{s ? `${s.trips}개` : "…"}</b>와 체크리스트
          {s && s.shared_trips > 0 && (
            <span className="acct-del__warn">그중 다른 사람과 함께 쓰는 일정 {s.shared_trips}개는 멤버들에게서도 사라져요</span>
          )}
        </li>
        <li>게시판에 올린 글 <b>{s ? `${s.posts}개` : "…"}</b> (그 글에 달린 댓글·저장 포함)</li>
        <li>내가 쓴 댓글 <b>{s ? `${s.comments}개` : "…"}</b></li>
        <li>닉네임 등 프로필과 로그인 정보</li>
      </ul>
      {s && s.joined_trips > 0 && (
        <p className="acct-del__note">멤버로 함께 쓰던 다른 사람의 일정 {s.joined_trips}개에서는 나만 빠져요. 그 일정에 고쳐 넣은 내용은 주인의 일정으로 남아요.</p>
      )}
      {loadErr && <p className="acct-del__note" role="alert">{loadErr}</p>}
      <p className="acct-del__note">카카오·구글·네이버 계정과 TripHelper의 연결은 각 서비스의 ‘연결된 서비스 관리’에서 끊을 수 있어요.</p>

      <form className="acct-del__form" onSubmit={submit}>
        <label htmlFor="acct-del-word">확인을 위해 <b>{CONFIRM_WORD}</b>를 입력하세요</label>
        <input
          id="acct-del-word"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          autoComplete="off"
          placeholder={CONFIRM_WORD}
          disabled={busy}
        />
        {err && <p className="acct-del__err" role="alert">{err}</p>}
        <div className="acct-del__btns">
          <Link className="btn" href="/trips/">취소</Link>
          <button className="btn acct-del__go" type="submit" disabled={word.trim() !== CONFIRM_WORD || busy}>
            {busy ? "지우는 중…" : "회원 탈퇴"}
          </button>
        </div>
      </form>
    </section>
  );
}
