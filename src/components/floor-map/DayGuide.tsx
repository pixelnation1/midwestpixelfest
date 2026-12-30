"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { address, directions } from "@/lib/trip";
import { selectListings, interests, type Listing } from "@/lib/program";
import { useWeekend } from "../program/useWeekend";
import { dayStamp, nextStart, pocketGuide } from "@/lib/floor-map/day";
import "./day.css";

const help: Listing[] = [
  {
    id: "parking",
    title: "Arrival & parking",
    group: "Services",
    href: "/travel#parking",
    note: "Campus maps, driving directions and drop-off updates.",
  },
  {
    id: "access",
    title: "Accessibility & families",
    group: "Services",
    href: "/attendee-services",
    note: "Mobility, seating, sensory needs, service animals and family facilities.",
  },
  {
    id: "entry",
    title: "Tickets & entry",
    group: "Services",
    href: "/tickets",
    note: "Check admission, kids’ passes and Ticketleap order help.",
  },
  {
    id: "signings",
    title: "Guest signings",
    group: "Services",
    href: "/guests/autographs",
    note: "Autographs, photo opportunities and guest policies.",
  },
  {
    id: "props",
    title: "Costume props",
    group: "Services",
    href: "/weapons-policy#prop-guide",
    note: "Check prop materials and inspection guidelines before packing.",
  },
  {
    id: "team",
    title: "Festival help",
    group: "Services",
    href: "/contact",
    note: "Send the festival team a question. For immediate help at the event, speak with staff.",
  },
];
const hints: Record<string, string> = {
  play: "retro consoles video games",
  cards: "tcg ccg",
  board: "board games",
  market: "art shopping booths merchandise vendors",
  access: "wheelchair quiet sensory restroom",
  entry: "check-in registration",
};
export function DayGuide({
  events,
  mapped,
}: {
  events: Listing[];
  mapped: boolean;
}) {
  const { saved, toggle, temporary } = useWeekend();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    function tick() {
      setNow(new Date());
    }
    tick();
    const timer = setInterval(tick, 60000);
    return () => clearInterval(timer);
  }, []);
  const all = selectListings([...events, ...interests], "", "", null);
  const mine = all.filter((x) => saved.includes(x.id));
  const next = now && nextStart(all, now);
  const rows = (
    filter === "My picks"
      ? mine
      : filter === "Services"
        ? help
        : filter === "Activities"
          ? all
          : [...all, ...help]
  ).filter((x) => {
    const text = [x.title, x.group, x.note, hints[x.id], x.date && dayStamp(x)]
      .join(" ")
      .toLowerCase();
    return query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .every((q) => text.includes(q));
  });
  return (
    <section className="day-guide" id="day-guide">
      <div className="day-pass">
        <div>
          <p className="day-kicker">October 16–17, 2027 · Emporia, KS</p>
          <h2>Webb Hall</h2>
          <p>
            Memorial Union · Second floor
            <br />
            {address}
          </p>
          <a href={directions()} className="day-gold">
            Get directions →
          </a>
        </div>
        <div>
          <p className="day-kicker">Your weekend</p>
          <h3>
            {mine.length} saved {mine.length === 1 ? "pick" : "picks"}
          </h3>
          <p>
            {temporary
              ? "Storage unavailable. Download your picks before leaving this page."
              : "Save activities here or in the weekend planner on this browser."}
          </p>
          <a
            download="Midwest-Pixel-Fest-2027.txt"
            href={
              "data:text/plain;charset=utf-8," +
              encodeURIComponent(pocketGuide(mine))
            }
          >
            Download offline guide ↓
          </a>
        </div>
      </div>
      <nav aria-label="Convention day shortcuts">
        {[
          ["Schedule", "/schedule#planner"],
          ["Parking", "/travel#parking"],
          ["Accessibility", "/attendee-services"],
          ["Tickets", "/tickets"],
          ["Latest news", "/news"],
        ].map(([name, url]) => (
          <Link key={url} href={url}>
            {name} →
          </Link>
        ))}
      </nav>
      {next && (
        <Link className="day-next" href={next.href}>
          Next start · {dayStamp(next)} Central · {next.title} →
        </Link>
      )}
      <h2>Festival directory</h2>
      <p>
        {mapped
          ? "Use the map above for published locations."
          : "The booth map is awaiting approval. Browse activities and services while locations are being finalized."}{" "}
        Times are Central.
      </p>
      <div className="day-filter">
        <input
          type="search"
          aria-label="Find an activity or service"
          placeholder="Try arcade, TCG or parking"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {["All", "Activities", "Services", "My picks"].map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            onClick={() => {
              setFilter(f);
              setQuery("");
            }}
          >
            {f}
            {f === "My picks" ? " (" + mine.length + ")" : ""}
          </button>
        ))}
      </div>
      <div role="status">
        {rows.length} {rows.length === 1 ? "result" : "results"}{" "}
        {query && <button onClick={() => setQuery("")}>Clear search</button>}
      </div>
      {!rows.length && (
        <div className="day-next">
          <p>
            {filter === "My picks" && !mine.length
              ? "Save an activity to see it here."
              : "No matches. Try another activity or service."}
          </p>
          <button
            onClick={() => {
              setFilter("All");
              setQuery("");
            }}
          >
            Browse all →
          </button>
        </div>
      )}
      <div className="trip-grid">
        {rows.map((x) => (
          <article key={x.id}>
            <p className="day-kicker">
              {x.group}
              {x.date ? " · " + dayStamp(x) : ""}
            </p>
            <h3>
              <Link href={x.href}>{x.title} →</Link>
            </h3>
            <p>{x.note}</p>
            {!help.includes(x) && (
              <button
                aria-label={"Save " + x.title}
                aria-pressed={saved.includes(x.id)}
                onClick={() => toggle(x.id)}
              >
                {saved.includes(x.id) ? "✓ Saved" : "+ Save"}
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
