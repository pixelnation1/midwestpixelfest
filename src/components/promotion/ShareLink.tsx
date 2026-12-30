"use client";
import { useState } from "react";
import { signal } from "./FestivalSignals";
export function ShareLink({
  title,
  path,
  label = "Share link",
  text,
}: {
  title: string;
  path: string;
  label?: string;
  text?: string;
}) {
  const [message, setMessage] = useState("");
  async function share() {
    const link = new URL(path, location.origin);
    link.searchParams.set("utm_source", "share");
    const url = link.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url, text });
        signal("shared");
        setMessage("Shared");
        return;
      } catch (e) {
        if (e instanceof Error && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      signal("link_copied");
      setMessage("Link copied");
    } catch {
      setMessage(url);
    }
  }
  return (
    <div className="my-4 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={share}
        className="min-h-11 cursor-pointer rounded-md border border-cyan/60 px-4 font-semibold text-cyan hover:bg-cyan/10"
      >
        {label}
      </button>
      <span className="break-all text-sm text-paper" role="status">
        {message}
      </span>
    </div>
  );
}
