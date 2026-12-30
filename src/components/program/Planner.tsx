"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  days,
  interests,
  readPlan,
  selectListings,
  type Listing,
} from "@/lib/program";
const key = "mpf-weekend-2027";
export function Planner({ events }: { events: Listing[] }) {
  const [day, setDay] = useState("");
  const [group, setGroup] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [only, setOnly] = useState(false);
  const [temporary, setTemporary] = useState(false);
  const rows = [...events, ...interests];
  useEffect(() => {
    function load() {
      try {
        setSaved(readPlan(localStorage.getItem(key)));
      } catch {
        setTemporary(true);
      }
    }
    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);
  function toggle(id: string) {
    const next = saved.includes(id)
      ? saved.filter((x) => x !== id)
      : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setTemporary(true);
    }
  }
  const results = selectListings(rows, day, group, only ? saved : null);
  const timed = results.filter((x) => x.date);
  const ideas = results.filter((x) => !x.date);
  function cards(items: Listing[]) {
    return (
      <ul className="plan-grid">
        {items.map((item) => {
          const active = saved.includes(item.id);
          return (
            <li key={item.id}>
              {item.date && (
                <p className="program-label">
                  {item.date === days[0] ? "Sat 16" : "Sun 17"} · {item.time}
                </p>
              )}
              <h3>{item.title}</h3>
              <p>{item.note}</p>
              <div>
                <Link href={item.href}>View details →</Link>
                <button
                  type="button"
                  aria-pressed={active}
                  aria-label={"Save " + item.title}
                  onClick={() => toggle(item.id)}
                >
                  {active ? "✓ Saved" : "+ Save"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    );
  }
  return (
    <section id="planner">
      <h2>Weekend planner</h2>
      <p className="plan-note">
        {temporary
          ? "Storage is unavailable. Picks last until you leave this page."
          : "Picks stay in this browser."}{" "}
        Saving an activity doesn’t reserve a spot.
      </p>
      <div className="plan-controls">
        {["Weekend", "Sat 16", "Sun 17"].map((label, i) => (
          <button
            key={label}
            aria-pressed={day === (days[i - 1] ?? "")}
            onClick={() => setDay(days[i - 1] ?? "")}
          >
            {label}
          </button>
        ))}
        <select
          aria-label="Filter by interest"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
        >
          <option value="">All interests</option>
          {[...new Set(interests.map((r) => r.group))].map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        <button
          aria-pressed={only}
          onClick={() => {
            setOnly(!only);
            setDay("");
            setGroup("");
          }}
        >
          My picks ({rows.filter((r) => saved.includes(r.id)).length})
        </button>
      </div>
      <p className="sr-only" role="status">
        {results.length} results
      </p>
      {timed.length > 0 && (
        <>
          <p className="program-label">Published times · Central</p>
          {cards(timed)}
        </>
      )}
      {!results.length && (
        <div className="plan-empty">
          <p>
            {day
              ? "No published times match this day and selection."
              : only
                ? "No saved picks match this view. Choose Save on an activity to add it here."
                : "No matching activities."}
          </p>
          <button
            onClick={() => {
              setOnly(false);
              setDay("");
              setGroup("");
            }}
          >
            Browse all activities
          </button>
        </div>
      )}
      {!!ideas.length && (
        <>
          <p className="program-label">Explore activities · Times pending</p>
          {cards(ideas)}
        </>
      )}
    </section>
  );
}
