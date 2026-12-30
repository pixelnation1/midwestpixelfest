"use client";

import { useMemo, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { FLOOR_PIN_CATEGORIES, floorPinLabel } from "@/lib/floor-map/model";
import type { PublicFloorMap, PublicFloorPin } from "@/lib/floor-map/model";

function MapDot({
  pin,
  selected,
  onClick,
}: {
  pin: PublicFloorPin;
  selected: boolean;
  onClick: () => void;
}) {
  const type = FLOOR_PIN_CATEGORIES.find((item) => item.value === pin.category);
  return (
    <button
      type="button"
      onClick={onClick}
      data-map-pin={pin.id}
      aria-pressed={selected}
      aria-label={"Locate " + pin.label + " on the map"}
      title={pin.label}
      style={{ left: pin.x_pct + "%", top: pin.y_pct + "%" }}
      className={
        "absolute z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-xs font-black shadow-[0_2px_8px_rgba(0,0,0,.8)] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-cyan " +
        (selected
          ? "bg-magenta text-white ring-4 ring-cyan"
          : "bg-[#102447] text-cyan hover:bg-magenta hover:text-white")
      }
    >
      {type?.emoji || "•"}
    </button>
  );
}

export function FloorMapExplorer({ maps }: { maps: PublicFloorMap[] }) {
  const [activeMap, setActiveMap] = useState(maps[0]?.id ?? "");
  const [type, setType] = useState("all");
  const [term, setTerm] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const map = maps.find((m) => m.id === activeMap) ?? maps[0];
  const pins = useMemo(() => {
    if (!map) return [];
    const search = term.trim().toLocaleLowerCase();
    return map.pins.filter(
      (p) =>
        (type === "all" || p.category === type) &&
        (!search ||
          [
            p.label,
            p.description,
            p.booth_label || "",
            p.exhibitor_name || "",
          ].some((x) => x.toLocaleLowerCase().includes(search))),
    );
  }, [map, type, term]);
  const selected = pins.find((pin) => pin.id === selectedId);
  const view = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!selectedId) return;
    for (const panel of [view.current, list.current]) {
      if (!panel) continue;
      const target = Array.from(
        panel.querySelectorAll<HTMLElement>("[data-map-pin]"),
      ).find((el) => el.dataset.mapPin === selectedId);
      if (!target) continue;
      const pos = target.getBoundingClientRect(),
        box = panel.getBoundingClientRect();
      panel.scrollBy({
        top: pos.top - box.top + (pos.height - panel.clientHeight) / 2,
        left: pos.left - box.left + (pos.width - panel.clientWidth) / 2,
      });
    }
  }, [selectedId, zoom]);
  function reset() {
    setTerm("");
    setType("all");
    setSelectedId(null);
    setZoom(1);
    view.current?.scrollTo(0, 0);
    list.current?.scrollTo(0, 0);
  }
  if (!map) {
    const links = [
      [
        "Arrival & parking",
        "Campus maps, directions and drop-off updates",
        "/travel#parking",
      ],
      [
        "Accessibility & families",
        "Mobility, sensory needs and family facilities",
        "/attendee-services",
      ],
      [
        "Vendor hall & artists",
        "Exhibitors, shops and Artist Alley",
        "/exhibitors",
      ],
      ["Gaming & cards", "Arcade, free play, tabletop and TCGs", "/gaming"],
      [
        "Cosplay contest",
        "Costumes, photo guidelines and applications",
        "/cosplay",
      ],
      ["Panels & workshops", "Programming and speaker proposals", "/panels"],
      [
        "Guest signings",
        "Photos, autographs and appearances",
        "/guests/autographs",
      ],
      ["Weekend planner", "Save picks and check published times", "/schedule"],
    ].filter(([title, note]) =>
      (title + " " + note).toLowerCase().includes(term.trim().toLowerCase()),
    );
    return (
      <section>
        <h2>Festival directory</h2>
        <p className="mt-3 text-muted">
          The booth map is awaiting approval. Search the guides below while
          locations are being finalized.
        </p>
        <label className="mt-6 block max-w-xl">
          Find an activity or service
          <input
            className="mt-2 block min-h-12 w-full rounded border border-line bg-panel px-4"
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Try parking, cards or cosplay"
          />
        </label>
        <p role="status" className="my-4 text-muted">
          {links.length} {links.length === 1 ? "guide" : "guides"}
        </p>
        {term && (
          <button className="mb-4 min-h-11 text-cyan underline" onClick={reset}>
            Clear search
          </button>
        )}
        <div className="trip-grid">
          {links.map(([title, note, url]) => (
            <Link href={url} key={title}>
              <h3>
                {title} <span>→</span>
              </h3>
              <p className="mt-3 text-muted">{note}</p>
            </Link>
          ))}
        </div>
      </section>
    );
  }
  return (
    <div>
      <div
        className="mb-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Floor map sections"
      >
        {maps.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={m.id === map.id}
            className={
              "min-h-11 border px-4 py-3 font-display text-sm uppercase tracking-wider " +
              (m.id === map.id
                ? "border-cyan bg-cyan text-ink"
                : "border-paper/20 bg-panel text-paper hover:border-cyan")
            }
            onClick={() => {
              setActiveMap(m.id);
              reset();
            }}
          >
            {m.title}
          </button>
        ))}
      </div>
      {map.description && (
        <p className="mb-6 max-w-3xl leading-relaxed text-muted">
          {map.description}
        </p>
      )}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border border-line bg-panel p-4">
        <label className="min-w-0 basis-60 grow text-sm text-muted">
          Find a location or booth
          <input
            type="search"
            value={term}
            onChange={(e) => {
              setTerm(e.target.value);
              setSelectedId(null);
            }}
            placeholder="Search booth, vendor, entrance..."
            className="mt-2 min-h-11 w-full min-w-0 border border-paper/25 bg-ink px-4 py-2 text-base text-paper placeholder:text-muted/70 sm:max-w-lg"
          />
        </label>
        <button
          type="button"
          onClick={reset}
          className="min-h-11 text-cyan underline"
        >
          Reset map
        </button>
        <div className="flex items-center gap-2" aria-label="Map zoom">
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom <= 1}
            onClick={() => setZoom((z) => Math.max(1, z - 0.5))}
            className="h-11 w-11 border border-cyan/40 text-xl text-cyan disabled:opacity-30"
          >
            −
          </button>
          <span className="min-w-12 text-center font-pixel text-[11px] text-paper">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom >= 2.5}
            onClick={() => setZoom((z) => Math.min(2.5, z + 0.5))}
            className="h-11 w-11 border border-cyan/40 text-xl text-cyan disabled:opacity-30"
          >
            +
          </button>
        </div>
      </div>
      <div className="mb-5 flex flex-wrap gap-2" aria-label="Location filters">
        <button
          type="button"
          aria-pressed={type === "all"}
          onClick={() => {
            setType("all");
            setSelectedId(null);
          }}
          className={
            "min-h-11 border px-3 py-2 font-display text-xs uppercase tracking-wider " +
            (type === "all"
              ? "border-gold bg-gold text-ink"
              : "border-paper/20 text-paper")
          }
        >
          All locations
        </button>
        {FLOOR_PIN_CATEGORIES.filter((c) =>
          map.pins.some((p) => p.category === c.value),
        ).map((c) => (
          <button
            key={c.value}
            type="button"
            aria-pressed={type === c.value}
            onClick={() => {
              setType(c.value);
              setSelectedId(null);
            }}
            className={
              "min-h-11 border px-3 py-2 font-display text-xs uppercase tracking-wider " +
              (type === c.value
                ? "border-gold bg-gold text-ink"
                : "border-paper/20 text-paper")
            }
          >
            {c.label}
          </button>
        ))}
      </div>
      <div role="status" className="mb-4">
        {selected && (
          <p className="border-l-4 border-gold bg-panel p-4">
            <strong>{selected.label}</strong>
            {selected.booth_label && " · Booth " + selected.booth_label}
            {selected.description && " — " + selected.description}
          </p>
        )}
      </div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(270px,.6fr)]">
        <div
          ref={view}
          className="min-w-0 self-start max-h-[65vh] overflow-auto border border-cyan/30 bg-[#e8eaf0]"
        >
          <div className="relative" style={{ width: zoom * 100 + "%" }}>
            {/* The underlying image is an organizer-approved event plan, not a generated schematic. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={map.image_url}
              alt={map.alt_text}
              className="block h-auto w-full select-none"
              draggable={false}
            />
            {pins.map((pin) => (
              <MapDot
                key={pin.id}
                pin={pin}
                selected={selectedId === pin.id}
                onClick={() => setSelectedId(pin.id)}
              />
            ))}
          </div>
        </div>
        <aside className="min-w-0 border border-line bg-panel p-5">
          <p
            className="font-pixel text-[11px] uppercase tracking-widest text-cyan"
            role="status"
          >
            {pins.length} locations
          </p>
          <h3 className="mt-3 font-display text-2xl uppercase tracking-wide text-paper">
            Find your way
          </h3>
          <p className="mt-2 text-xs text-muted">
            Select a marker or listing. Zoom in and scroll the plan for a closer
            look.
          </p>
          <div
            ref={list}
            className="mt-5 max-h-[510px] space-y-2 overflow-auto"
          >
            {pins.map((pin) => (
              <button
                key={pin.id}
                aria-pressed={pin.id === selectedId}
                data-map-pin={pin.id}
                type="button"
                onClick={() => setSelectedId(pin.id)}
                className={
                  "block w-full border p-3 text-left " +
                  (selectedId === pin.id
                    ? "border-magenta bg-magenta/10"
                    : "border-line bg-ink hover:border-cyan")
                }
              >
                <span className="font-pixel text-[10px] uppercase tracking-wider text-cyan">
                  {floorPinLabel(pin.category)}
                </span>
                <span className="mt-1 block font-display text-lg uppercase tracking-wide text-paper">
                  {pin.label}
                </span>
                {pin.booth_label && (
                  <span className="mt-1 block text-xs text-gold">
                    Booth {pin.booth_label}
                  </span>
                )}
                {selectedId === pin.id && (
                  <>
                    {pin.description && (
                      <span className="mt-2 block whitespace-pre-wrap text-sm leading-relaxed text-muted">
                        {pin.description}
                      </span>
                    )}
                    {pin.exhibitor_url && (
                      <span className="mt-3 block text-sm text-cyan">
                        Exhibitor: {pin.exhibitor_name} →
                      </span>
                    )}
                  </>
                )}
              </button>
            ))}
            {pins.length === 0 && (
              <p className="border border-line p-5 text-sm text-muted">
                No locations match. Try a different search or filter.
              </p>
            )}
          </div>
          {selected?.exhibitor_url && (
            <Link
              href={selected.exhibitor_url}
              className="mt-5 inline-flex min-h-11 items-center border border-cyan px-4 py-3 font-display text-sm uppercase text-cyan"
            >
              Open exhibitor profile →
            </Link>
          )}
        </aside>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted">
        Floor maps, booth assignments and routes can change. Follow on-site
        signs and staff directions, particularly for accessible routes and
        emergency procedures. Do not use this attendee map for emergency
        evacuation instructions.
      </p>
    </div>
  );
}
