"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { remainingFrom } from "@/lib/weekend";
type Remaining = ReturnType<typeof remainingFrom>;

function pad(value: number, size: number) {
  return String(value).padStart(size, "0");
}

export function ArcadeCountdown() {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    let id: number;
    function tick() {
      const now = Date.now();
      const current = remainingFrom(now);
      setRemaining(current);
      if (!current.ended) id = window.setTimeout(tick, 60000 - (now % 60000));
    }
    tick();

    return () => window.clearTimeout(id);
  }, []);

  const days = remaining ? pad(remaining.days, 3) : "---";
  const hours = remaining ? pad(remaining.hours, 2) : "--";
  const minutes = remaining ? pad(remaining.minutes, 2) : "--";

  return (
    <div className="rounded-lg border border-white/15 bg-[#0b0c22] px-4 py-8">
      <div className="text-center">
        {!remaining?.started && (
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-paper">
            Countdown to opening day
          </p>
        )}
        {remaining?.started ? (
          <p className="mt-4 font-display text-3xl uppercase tracking-wide text-gold">
            {remaining.ended ? "Thanks for joining us" : "The weekend is here"}
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-3 gap-3">
            <ScoreCell value={days} unit="Days" />
            <ScoreCell value={hours} unit="Hours" />
            <ScoreCell value={minutes} unit="Minutes" />
          </div>
        )}
        <div className="mt-4 flex flex-wrap justify-center gap-x-5 text-sm font-bold text-cyan">
          {!remaining?.started && (
            <a
              href="/festival.ics"
              download
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              Save the weekend
            </a>
          )}
          <Link
            className="inline-flex min-h-11 items-center underline underline-offset-4"
            href={
              remaining?.started && !remaining.ended ? "/schedule" : "/news"
            }
          >
            {remaining?.started && !remaining.ended
              ? "View schedule"
              : "Festival updates"}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ScoreCell({ value, unit }: { value: string; unit: string }) {
  return (
    <div className="px-1 py-2">
      <p className="font-display text-4xl tabular-nums text-gold sm:text-5xl">
        {value}
      </p>
      <p className="mt-3 text-sm text-paper">{unit}</p>
    </div>
  );
}
