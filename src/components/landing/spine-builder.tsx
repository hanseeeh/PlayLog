"use client";

import { useId, useState } from "react";
import { ShelfSpine } from "@/components/landing/landing-shelf";
import type { Entry, Platform } from "@/lib/types";

const PLATFORMS: Platform[] = ["PC", "PS5", "Switch", "Xbox"];

function hoursLabel(hours: number) {
  if (hours < 10) return "a weekend";
  if (hours < 40) return "a few weeks";
  if (hours < 120) return "a whole season";
  return "a lost summer";
}

export function SpineBuilder({ games }: { games: Entry[] }) {
  const ratingId = useId();
  const hoursId = useId();
  const [gameIndex, setGameIndex] = useState(0);
  const [rating, setRating] = useState(4.5);
  const [hours, setHours] = useState(40);
  const [platform, setPlatform] = useState<Platform>("PC");

  const base = games[gameIndex];
  const entry: Entry = { ...base, rating, hours, platform };

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-16">
      <div
        className="relative flex h-[400px] [--stage-h:320px] md:[--stage-h:400px] items-end justify-center md:h-[480px]"
        style={{ ["--shelf-h" as string]: "var(--stage-h)" }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 border-t border-dashed border-mist/30"
          style={{ bottom: "calc(var(--stage-h) + 12px)" }}
        >
          <span className="absolute -top-6 right-0 text-[12px] text-mist/60">5 of 5</span>
        </div>
        <div className="relative z-10 pb-3">
          <ShelfSpine key={`${base.id}-${platform}`} entry={entry} />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-3 bg-daisy-light" />
      </div>

      <div className="flex flex-col justify-center gap-9">
        <fieldset>
          <legend className="text-[14px] text-mist/70">Game</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {games.map((game, index) => (
              <button
                key={game.id}
                type="button"
                aria-pressed={index === gameIndex}
                onClick={() => setGameIndex(index)}
                className="rounded-[3px] border border-mist/25 px-3 py-1.5 text-[14px] transition-colors hover:border-mist/60 aria-pressed:border-cyan aria-pressed:bg-cyan aria-pressed:text-void"
              >
                {game.game.title}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor={ratingId} className="text-[14px] text-mist/70">
              Your rating sets the height
            </label>
            <output htmlFor={ratingId} className="font-pixel text-[22px]">
              {rating.toFixed(1)}
            </output>
          </div>
          <input
            id={ratingId}
            type="range"
            min={0.5}
            max={5}
            step={0.5}
            value={rating}
            onChange={(event) => setRating(Number(event.target.value))}
            className="range mt-3 w-full"
          />
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor={hoursId} className="text-[14px] text-mist/70">
              Hours played set the thickness
            </label>
            <output htmlFor={hoursId} className="font-pixel text-[22px]">
              {hours}h
            </output>
          </div>
          <input
            id={hoursId}
            type="range"
            min={1}
            max={300}
            value={hours}
            onChange={(event) => setHours(Number(event.target.value))}
            className="range mt-3 w-full"
          />
          <p className="mt-2 text-[13px] text-mist/60">That is {hoursLabel(hours)}.</p>
        </div>

        <fieldset>
          <legend className="text-[14px] text-mist/70">The platform colours the cap</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {PLATFORMS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === platform}
                onClick={() => setPlatform(option)}
                className="rounded-[3px] border border-mist/25 px-3 py-1.5 text-[14px] transition-colors hover:border-mist/60 aria-pressed:border-cyan aria-pressed:bg-cyan aria-pressed:text-void"
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
