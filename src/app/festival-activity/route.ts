import { exhibitors } from "@/content/festival";
import { readSignal } from "@/lib/promotion";
export function POST(request: Request) {
  const signal = readSignal(request.headers);
  if (!signal || request.headers.get("sec-fetch-site") !== "same-origin")
    return new Response(null, { status: 400 });
  const id = request.headers.get("x-mpf-exhibitor");
  const exhibitor = id && signal.campaign === "vendor" && exhibitors.some(v => v.id === id)
    ? id : undefined;
  if (signal.stage === "exhibitor_visit" && !exhibitor)
    return new Response(null, { status: 400 });
  console.info("mpf_promotion", exhibitor ? { ...signal, exhibitor } : signal);
  return new Response(null, { status: 204 });
}
