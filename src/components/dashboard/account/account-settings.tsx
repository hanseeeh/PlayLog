'use client';

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { Field } from "@/components/shared/field";
import { useLibrary } from "@/components/shared/library/library-provider";
import { NAME_MAX, PASSWORD_MAX, PASSWORD_MIN } from "@/lib/account";
import { authClient } from "@/lib/auth-client";
import { openPage } from "@/lib/open-page";
import { BUTTON } from "@/lib/site";

type AuthError = { code?: string; status?: number };
type Outcome = { saved: boolean; text: string } | null;

function errorMessage({ code, status }: AuthError) {
  if (code === "INVALID_PASSWORD") return "That is not your current password. Check it and try again.";
  if (code === "SESSION_EXPIRED") return "Log out, log in again, then delete your account.";
  if (status === 401) return "You are logged out. Log in, then try again.";
  if (status === 429) return "Too many tries. Wait a minute, then try again.";
  return "PlayLog could not reach your account. Check your connection and try again.";
}

function useRequest() {
  const [busy, setBusy] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>(null);

  const send = async (request: () => Promise<{ error: AuthError | null }>, success: string) => {
    setBusy(true);
    setOutcome(null);
    const { error } = await request().catch(() => ({ error: {} as AuthError }));
    setBusy(false);
    setOutcome(error ? { saved: false, text: errorMessage(error) } : { saved: true, text: success });
    return !error;
  };

  return { busy, outcome, setOutcome, send };
}

function Result({ outcome }: { outcome: Outcome }) {
  if (!outcome) return null;
  return outcome.saved ? (
    <p role="status" className="text-[15px] font-semibold text-lilac">
      {outcome.text}
    </p>
  ) : (
    <p role="alert" className="rounded-[14px] bg-mist px-4 py-3 text-[15px] font-semibold leading-[1.5] text-void">
      {outcome.text}
    </p>
  );
}

function Setting({ title, note, children }: { title: string; note: ReactNode; children: ReactNode }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <div>
        <h2 className="text-[24px] font-bold tracking-[-0.01em]">{title}</h2>
        <p className="mt-2 max-w-[44ch] text-[16px] leading-[1.6] text-mist/70">{note}</p>
      </div>
      <div className="rounded-[28px] bg-[#0a0d4f] p-5 ring-1 ring-mist/15 sm:p-8">{children}</div>
    </section>
  );
}

function PlayerName({ name, email }: { name: string; email: string }) {
  const router = useRouter();
  const [value, setValue] = useState(name);
  const { busy, outcome, setOutcome, send } = useRequest();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const next = value.trim();
    if (!next) return setOutcome({ saved: false, text: "Enter a player name." });
    setValue(next);
    if (await send(() => authClient.updateUser({ name: next }), "Name saved.")) router.refresh();
  };

  return (
    <Setting
      title="Player name"
      note={
        <>
          Shown in your menu. You log in with <span className="break-words text-mist">{email}</span>.
        </>
      }
    >
      <form onSubmit={submit} className="space-y-5">
        <Field
          label="Player name"
          name="name"
          autoComplete="nickname"
          maxLength={NAME_MAX}
          required
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setOutcome(null);
          }}
        />
        <Result outcome={outcome} />
        <button type="submit" disabled={busy} className={`${BUTTON.primary} disabled:opacity-60`}>
          {busy ? "Saving…" : "Save name"}
        </button>
      </form>
    </Setting>
  );
}

function Password({ email }: { email: string }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const { busy, outcome, send } = useRequest();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const changed = await send(
      () => authClient.changePassword({ currentPassword: current, newPassword: next, revokeOtherSessions: true }),
      "Password changed. Your other devices are logged out.",
    );
    if (!changed) return;
    setCurrent("");
    setNext("");
  };

  return (
    <Setting title="Password" note="Changing it logs you out everywhere except on this device.">
      <form onSubmit={submit} className="space-y-5">
        <input type="email" name="email" autoComplete="username" value={email} readOnly hidden />
        <Field
          label="Current password"
          name="current-password"
          type="password"
          autoComplete="current-password"
          maxLength={PASSWORD_MAX}
          required
          value={current}
          onChange={(event) => setCurrent(event.target.value)}
        />
        <Field
          label="New password"
          name="new-password"
          type="password"
          autoComplete="new-password"
          minLength={PASSWORD_MIN}
          maxLength={PASSWORD_MAX}
          required
          hint={`At least ${PASSWORD_MIN} characters.`}
          value={next}
          onChange={(event) => setNext(event.target.value)}
        />
        <Result outcome={outcome} />
        <button type="submit" disabled={busy} className={`${BUTTON.primary} disabled:opacity-60`}>
          {busy ? "Changing…" : "Change password"}
        </button>
      </form>
    </Setting>
  );
}

function DeleteAccount({ hasPassword }: { hasPassword: boolean }) {
  const { entries } = useLibrary();
  const [asking, setAsking] = useState(false);
  const [password, setPassword] = useState("");
  const { busy, outcome, setOutcome, send } = useRequest();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const deleted = await send(
      () => authClient.deleteUser(hasPassword ? { password } : {}),
      "Account deleted. Taking you to the homepage…",
    );
    if (deleted) openPage("/");
  };

  const games = entries.length === 1 ? "your 1 game" : `all ${entries.length} of your games`;

  return (
    <Setting
      title="Delete account"
      note={`This deletes your account${entries.length ? `, ${games}, and every rating and note` : ""}. It can't be undone.`}
    >
      {asking ? (
        <form onSubmit={submit} className="space-y-5">
          {hasPassword ? (
            <Field
              label="Enter your password to delete this account"
              name="password"
              type="password"
              autoComplete="current-password"
              maxLength={PASSWORD_MAX}
              autoFocus
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          ) : (
            <p className="text-[16px] font-semibold">Delete this account for good?</p>
          )}
          <Result outcome={outcome} />
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-mist px-7 py-3 text-[15px] font-semibold text-void transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac disabled:opacity-60"
            >
              {busy ? "Deleting…" : "Delete for good"}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setAsking(false);
                setPassword("");
                setOutcome(null);
              }}
              className={BUTTON.outline}
            >
              Keep my account
            </button>
          </div>
        </form>
      ) : (
        <button type="button" onClick={() => setAsking(true)} className={BUTTON.outline}>
          Delete account
        </button>
      )}
    </Setting>
  );
}

export function AccountSettings({ name, email, hasPassword }: { name: string; email: string; hasPassword: boolean }) {
  return (
    <div className="mt-14 space-y-16">
      <PlayerName name={name} email={email} />
      {hasPassword && <Password email={email} />}
      <DeleteAccount hasPassword={hasPassword} />
    </div>
  );
}
