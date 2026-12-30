import { readSignal } from "@/lib/promotion";
export function POST(request: Request) {
  const signal = readSignal(request.headers);
  if (!signal || request.headers.get("sec-fetch-site") !== "same-origin")
    return new Response(null, { status: 400 });
  console.info("mpf_promotion", signal);
  return new Response(null, { status: 204 });
}
