'use client';

import Link from "next/link";
import { useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { DatePicker } from "@/components/dashboard/game/date-picker";
import { Spine } from "@/components/dashboard/shelf/spine";
import { useLibrary } from "@/components/shared/library/library-provider";
import { Select } from "@/components/shared/library/select";
import { EMPTY_LOG, MAX_RATING, STATUSES, type Game, type LibraryEntry, type Status } from "@/lib/games";
import { BUTTON } from "@/lib/site";

const INPUT =
  "h-12 w-full rounded-full bg-mist/[0.07] px-5 text-[16px] text-mist ring-1 ring-mist/15 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none placeholder:text-mist/50 focus:outline-2 focus:outline-lilac";
const RATINGS = Array.from({ length: MAX_RATING }, (_, index) => index + 1);

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-[15px] font-semibold">{label}</p>
      {children}
    </div>
  );
}

function Field({ label, ...props }: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[15px] font-semibold">{label}</span>
      <input {...props} className={INPUT} />
    </label>
  );
}

function RatingPicker({ value, onChange }: { value: number | null; onChange: (value: number | null) => void }) {
  return (
    <div role="group" aria-label="Your rating" className="flex h-24 items-end gap-2">
      {RATINGS.map((rating) => (
        <button
          key={rating}
          type="button"
          aria-label={`${rating} out of ${MAX_RATING}`}
          aria-pressed={value === rating}
          onClick={() => onChange(value === rating ? null : rating)}
          style={{ height: `${40 + rating * 12}%` }}
          className={`grid max-w-11 flex-1 place-items-end justify-center rounded-t-[4px] pb-1.5 text-[16px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac ${value && rating <= value ? "bg-lilac text-void" : "bg-mist/[0.1] text-mist/75 hover:bg-mist/20"}`}
        >
          {rating}
        </button>
      ))}
    </div>
  );
}

function LogForm({ entry }: { entry: LibraryEntry }) {
  const { update, remove } = useLibrary();
  const [status, setStatus] = useState<Status>(entry.status);
  const [log, setLog] = useState(entry.log ?? EMPTY_LOG);
  const [hours, setHours] = useState(entry.log?.hours?.toString() ?? "");
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");

  const change = (next: Partial<typeof log>) => {
    setLog((current) => ({ ...current, ...next }));
    setState("idle");
  };
  const draft = { ...log, hours: hours === "" ? null : Number(hours) };
  const platforms = [...new Set([...entry.platforms.map(({ name }) => name), ...(log.platform ? [log.platform] : [])])];

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setState("saving");
    setState((await update(entry.id, { status, log: draft })) ? "saved" : "idle");
  };

  return (
    <form onSubmit={submit} className="grid gap-10 xl:grid-cols-[1fr_auto]">
      <div className="grid gap-6 sm:grid-cols-2">
        <Labelled label="Status">
          <Select
            label="Status"
            value={status}
            options={STATUSES.map((option) => ({ value: option, label: option }))}
            onChange={(value) => {
              setStatus(value as Status);
              setState("idle");
            }}
          />
        </Labelled>
        <Labelled label="Played on">
          <Select
            label="Played on"
            value={log.platform ?? ""}
            options={[{ value: "", label: "Not set" }, ...platforms.map((name) => ({ value: name, label: name }))]}
            onChange={(platform) => change({ platform: platform || null })}
          />
        </Labelled>
        <Labelled label="Your rating">
          <RatingPicker value={log.rating} onChange={(rating) => change({ rating })} />
        </Labelled>
        <div className="self-end">
          <Field
            label="Hours played"
            type="number"
            inputMode="decimal"
            min={0}
            max={100000}
            step="any"
            value={hours}
            onChange={(event) => {
              setHours(event.target.value);
              setState("idle");
            }}
          />
        </div>
        <DatePicker
          label="Started"
          max={log.finishedOn}
          value={log.startedOn}
          onChange={(startedOn) => change({ startedOn })}
        />
        <DatePicker
          label="Finished"
          min={log.startedOn}
          value={log.finishedOn}
          onChange={(finishedOn) => change({ finishedOn })}
        />
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-[15px] font-semibold">Notes</span>
          <textarea
            rows={4}
            maxLength={2000}
            placeholder="What will you want to remember?"
            value={log.note}
            onChange={(event) => change({ note: event.target.value })}
            className="w-full rounded-[22px] bg-mist/[0.07] px-5 py-4 text-[16px] leading-[1.6] text-mist ring-1 ring-mist/15 placeholder:text-mist/50 focus:outline-2 focus:outline-lilac"
          />
        </label>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button type="submit" disabled={state === "saving"} className={`${BUTTON.primary} disabled:opacity-60`}>
            {state === "saving" ? "Saving…" : "Save"}
          </button>
          <button
            type="button"
            onClick={() => remove(entry.id)}
            className="h-12 rounded-full px-5 text-[15px] font-semibold text-mist/70 transition-colors hover:bg-mist/10 hover:text-mist"
          >
            Remove from library
          </button>
          <p role="status" className="text-[15px] font-semibold text-lilac">
            {state === "saved" && (
              <>
                Saved.{" "}
                <Link href="/home" className="underline underline-offset-4 hover:text-mist">
                  See your shelf
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="hidden w-32 xl:block">
        <div className="flex h-72 items-end justify-center">
          <Spine title={entry.title} status={status} log={draft} />
        </div>
        <div className="h-3 rounded-[3px] bg-lilac" />
      </div>
    </form>
  );
}

export function GameLog({ game }: { game: Game }) {
  const { entries, add } = useLibrary();
  const entry = entries.find(({ id }) => id === game.id);
  return (
    <section aria-labelledby="game-log" className="rounded-[28px] bg-[#0a0d4f] p-5 ring-1 ring-mist/15 sm:p-8">
      <h2 id="game-log" className="text-[24px] font-bold tracking-[-0.01em]">
        {entry ? "Your log" : "Not on your shelf yet"}
      </h2>
      {entry ? (
        <div className="mt-7">
          <LogForm key={entry.id} entry={entry} />
        </div>
      ) : (
        <>
          <p className="mt-3 text-[16px] text-mist/75">Add it to rate it, log your hours, and keep notes.</p>
          <button type="button" onClick={() => add(game)} className={`${BUTTON.primary} mt-6`}>
            Add to library
          </button>
        </>
      )}
    </section>
  );
}
