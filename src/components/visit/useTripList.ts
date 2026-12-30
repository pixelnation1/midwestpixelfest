"use client";
import { useEffect, useState } from "react";
import { readPlan } from "@/lib/program";
export function useTripList(key: string) {
  const [items, setItems] = useState<string[]>([]);
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    function load() {
      try {
        setItems(readPlan(localStorage.getItem(key)));
      } catch {
        setTemporary(true);
      }
    }
    function sync(e: StorageEvent) {
      if (e.key === key || e.key === null) load();
    }
    load();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [key]);
  function save(next: string[]) {
    setItems(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setTemporary(true);
    }
  }
  return {
    items,
    temporary,
    clear: () => save([]),
    toggle: (id: string) =>
      save(
        items.includes(id)
          ? items.filter((item) => item !== id)
          : [...items, id],
      ),
  };
}
