"use client";
import { useEffect, useState } from "react";
import { readPlan } from "@/lib/program";
const key = "mpf-weekend-2027";
export function useWeekend() {
  const [saved, setSaved] = useState<string[]>([]);

  const [temporary, setTemporary] = useState(false);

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
  return { saved, temporary, toggle };
}
