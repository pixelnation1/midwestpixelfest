"use client";
import { useState } from "react";
import { signal } from "@/components/promotion/FestivalSignals";

export function Copy({ label, value }: { label: string; value: string }) {
  const [result, setResult] = useState({ value: "", message: "" });
  return <section className="border border-line bg-panel p-4">
    <h2 className="font-display text-2xl uppercase text-gold">{label}</h2>
    <p className="my-3 whitespace-pre-wrap [overflow-wrap:anywhere] select-all">{value}</p>
    <button type="button" aria-label={"Copy " + label} className="min-h-11 cursor-pointer border border-cyan px-4 font-bold text-cyan" onClick={async()=>{
      try {
        await navigator.clipboard.writeText(value);
        setResult({value,message:"Copied"});
        signal(label.endsWith("link") ? "link_copied" : "caption_copied");
      } catch { setResult({value,message:"Select the text above and copy it manually."}); }
    }}>Copy</button>
    <span className="ml-3" role="status">{result.value===value ? result.message : ""}</span>
  </section>;
}
