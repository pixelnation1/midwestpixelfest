"use client";

import { useEffect, useState } from "react";
import { event, site } from "@/lib/site";

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  started: boolean;
  ended?: boolean;
};

function remainingFrom(now: number): Remaining {
  const target = Date.parse(event.startDate);
  const diff = target - now;
  if (!Number.isFinite(target) || diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      started: true,
      ended: now > Date.parse(event.endDate),
    };
  }
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    started: false,
  };
}

function pad(value: number, size: number) {
  return String(value).padStart(size, "0");
}

export function ArcadeCountdown() {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(remainingFrom(Date.now()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const days = remaining ? pad(remaining.days, 3) : "---";
  const hours = remaining ? pad(remaining.hours, 2) : "--";
  const minutes = remaining ? pad(remaining.minutes, 2) : "--";

  return (
    <div className="rounded-lg border border-white/15 bg-[#0b0c22] px-4 py-8">
      <p className="sr-only">
        Midwest Pixel Fest is scheduled to open {event.doorsLabel} on October
        16, 2027 in {site.location}.
      </p>
      <div aria-hidden="true" className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-paper">
          Countdown to opening day
        </p>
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
