'use client';

import { motion, MotionConfig } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useState, type ComponentProps, type FormEvent } from "react";
import { PlayerShelf } from "@/components/public/login/player-shelf";
import { PASSWORD_MIN, type Provider } from "@/lib/account";
import { authClient } from "@/lib/auth-client";
import { openPage } from "@/lib/open-page";
import { BUTTON } from "@/lib/site";

type Mode = "continue" | "new";
type Status = "idle" | "loading" | "unlocked";
type AuthError = { code?: string; status?: number } | null;

const MODES = {
  continue: { label: "Continue", hint: "I have an account", title: "Pick up where you left off", submit: "Log in" },
  new: { label: "New game", hint: "I'm new here", title: "Start your own shelf", submit: "Create account" },
};
const AFTER_LOGIN = "/home";
const EMAIL = /^\S+@\S+\.\S+$/;

function errorMessage(error: AuthError) {
  if (error?.code === "NOT_CONFIGURED") {
    return "Accounts are not open yet. You can still browse games and keep a library in this browser.";
  }
  if (error?.code === "INVALID_EMAIL_OR_PASSWORD") return "Wrong email or password. Check both and try again.";
  if (error?.code?.startsWith("USER_ALREADY_EXISTS")) {
    return "That email already has an account. Choose Continue to log in.";
  }
  if (error?.status === 429) return "Too many tries. Wait a minute, then try again.";
  return "PlayLog could not reach your account. Check your connection and try again.";
}

function Field({ label, hint, ...props }: ComponentProps<"input"> & { label: string; hint?: string }) {
  return (
    <label className="block">
      <span className="text-[15px] font-semibold">{label}</span>
      <input
        {...props}
        className="mt-2 h-13 w-full rounded-[14px] bg-void/60 px-4 text-[16px] text-mist ring-1 ring-mist/25 transition-shadow placeholder:text-mist/50 autofill:shadow-[inset_0_0_0_60px_var(--color-void)] autofill:[-webkit-text-fill-color:var(--color-mist)] focus:outline-2 focus:outline-lilac"
      />
      {hint && <span className="mt-1.5 block text-[14px] text-mist/65">{hint}</span>}
    </label>
  );
}

function Quests({ quests }: { quests: { label: string; done: boolean }[] }) {
  const done = quests.filter((quest) => quest.done).length;
  return (
    <div className="mt-8 hidden lg:block">
      <div className="flex items-center gap-4">
        <div aria-hidden="true" className="flex flex-1 gap-1.5">
          {quests.map((quest, index) => (
            <span key={quest.label} className="h-3 flex-1 overflow-hidden rounded-[3px] bg-mist/15">
              <motion.span
                className="block h-full origin-left bg-lilac"
                initial={false}
                animate={{ scaleX: index < done ? 1 : 0 }}
              />
            </span>
          ))}
        </div>
        <p className="text-[15px] font-semibold">
          {done} of {quests.length} done
        </p>
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-3 text-[15px]">
        {quests.map((quest) => (
          <li key={quest.label} className={`flex items-center gap-2.5 ${quest.done ? "text-mist" : "text-mist/65"}`}>
            <span
              aria-hidden="true"
              className={`h-3.5 w-3.5 rotate-45 rounded-[3px] transition-colors ${quest.done ? "bg-lilac" : "ring-2 ring-inset ring-mist/40"}`}
            />
            {quest.label}
            {quest.done && <span className="sr-only">, done</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SignedIn({ name, onLogOut }: { name: string; onLogOut: () => void }) {
  return (
    <>
      <h2 className="text-[26px] font-bold tracking-[-0.01em]">You&apos;re logged in, {name}</h2>
      <p className="mt-3 text-[16px] leading-[1.6] text-mist/75">Your account is ready on this device.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={AFTER_LOGIN} className={BUTTON.primary}>
          Go to my games
        </a>
        <button type="button" onClick={onLogOut} className={BUTTON.outline}>
          Log out
        </button>
      </div>
    </>
  );
}

export function LoginScreen({
  providers,
  initialMode = "continue",
  initialError = "",
}: {
  providers: Provider[];
  initialMode?: Mode;
  initialError?: string;
}) {
  const { data: session } = authClient.useSession();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState(initialError);
  const [misses, setMisses] = useState(0);

  const isNew = mode === "new";
  const quests = [
    ...(isNew ? [{ label: "Name your player", done: name.trim().length > 0 }] : []),
    { label: "Add your email", done: EMAIL.test(email) },
    {
      label: isNew ? `Set ${PASSWORD_MIN} or more characters` : "Enter your password",
      done: password.length >= (isNew ? PASSWORD_MIN : 1),
    },
  ];
  const progress = quests.filter((quest) => quest.done).length / quests.length;
  const player = session?.user.name ?? (isNew ? name.trim() : email.split("@")[0]);
  const loading = status === "loading";
  const unlocked = status === "unlocked";

  const fail = (reason: AuthError) => {
    setStatus("idle");
    setError(errorMessage(reason));
    setMisses((count) => count + 1);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (status !== "idle") return;
    setStatus("loading");
    setError("");
    try {
      const result = isNew
        ? await authClient.signUp.email({ name: name.trim(), email, password })
        : await authClient.signIn.email({ email, password });
      if (result.error) return fail(result.error);
      setStatus("unlocked");
      setTimeout(() => openPage(AFTER_LOGIN), 1200);
    } catch {
      fail(null);
    }
  };

  const enterWith = async (provider: Provider["id"]) => {
    setStatus("loading");
    setError("");
    try {
      const result = await authClient.signIn.social({ provider, callbackURL: AFTER_LOGIN, errorCallbackURL: "/login" });
      if (result.error) fail(result.error);
    } catch {
      fail(null);
    }
  };

  const logOut = async () => {
    await authClient.signOut().catch(() => null);
    setStatus("idle");
    setPassword("");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-10 px-5 pb-16 pt-4 md:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div className="min-w-0">
          <h1 className="wordmark max-w-[14ch] text-balance text-[clamp(1.9rem,4.4vw,4rem)] uppercase leading-[0.95] tracking-[-0.035em] lg:min-h-[2.85em]">
            {MODES[mode].title}
          </h1>
          <div className="mt-8">
            <PlayerShelf name={player} progress={session ? 1 : progress} misses={misses} unlocked={unlocked} />
          </div>
          {!session && <Quests quests={quests} />}
        </div>

        <div className="rounded-[28px] bg-[#0a0d4f] p-5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] ring-1 ring-mist/15 sm:p-8">
          {unlocked ? (
            <div role="status" className="py-16 text-center">
              <p className="wordmark text-[clamp(1.6rem,3vw,2.4rem)] uppercase leading-[1] tracking-[-0.03em]">
                Shelf unlocked
              </p>
              <p className="mt-4 text-[16px] text-mist/75">Taking you to your games…</p>
            </div>
          ) : session ? (
            <SignedIn name={session.user.name} onLogOut={logOut} />
          ) : (
            <>
              <div role="group" aria-label="Log in or sign up" className="grid grid-cols-2 gap-2">
                {(Object.keys(MODES) as Mode[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={mode === option}
                    disabled={loading}
                    onClick={() => {
                      setMode(option);
                      setError("");
                    }}
                    className="relative isolate rounded-[18px] px-4 py-4 text-left transition-colors hover:bg-mist/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac sm:px-5"
                  >
                    {mode === option && (
                      <motion.span
                        layoutId="login-mode"
                        className="absolute inset-0 -z-10 rounded-[18px] bg-cobalt"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="block text-[18px] font-bold sm:text-[20px]">{MODES[option].label}</span>
                    <span className="mt-0.5 block text-[14px] text-mist/80">{MODES[option].hint}</span>
                  </button>
                ))}
              </div>

              <form onSubmit={submit} className="mt-7 space-y-5">
                {isNew && (
                  <Field
                    label="Player name"
                    name="name"
                    autoComplete="nickname"
                    placeholder="Shown on your spine"
                    maxLength={24}
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                )}
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <div className="relative">
                  <Field
                    label="Password"
                    name="password"
                    type={visible ? "text" : "password"}
                    autoComplete={isNew ? "new-password" : "current-password"}
                    minLength={isNew ? PASSWORD_MIN : undefined}
                    maxLength={128}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    hint={isNew ? `At least ${PASSWORD_MIN} characters. Each step makes your spine taller.` : undefined}
                  />
                  <button
                    type="button"
                    aria-pressed={visible}
                    onClick={() => setVisible((shown) => !shown)}
                    className="absolute right-0 top-0 text-[15px] font-semibold text-lilac hover:text-mist focus-visible:outline-2 focus-visible:outline-lilac"
                  >
                    {visible ? "Hide" : "Show"}
                  </button>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-[14px] bg-mist px-4 py-3 text-[15px] font-semibold leading-[1.5] text-void"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={`${BUTTON.primary} w-full py-3.5 text-[16px] disabled:pointer-events-none disabled:opacity-60`}
                >
                  {loading ? "Checking…" : MODES[mode].submit}
                </button>
              </form>

              {providers.length > 0 && (
                <div className="mt-6">
                  <p className="text-center text-[15px] text-mist/70">Or use an account you already have</p>
                  <div className="mt-4 flex gap-3">
                    {providers.map(({ id, label }) => (
                      <button
                        key={id}
                        type="button"
                        disabled={loading}
                        onClick={() => enterWith(id)}
                        className={`${BUTTON.outline} flex-1 disabled:pointer-events-none disabled:opacity-60`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}

export function LoginFromUrl({ providers }: { providers: Provider[] }) {
  const params = useSearchParams();
  const isNew = params.has("new");
  return (
    <LoginScreen
      key={String(isNew)}
      providers={providers}
      initialMode={isNew ? "new" : "continue"}
      initialError={params.has("error") ? "That login did not finish. Try again or use your email." : ""}
    />
  );
}
