import { guestActions } from "@/lib/guest-path";
export function POST(request: Request) {
  const stage = guestActions.find(
    (a) => a === request.headers.get("x-mpf-guest"),
  );
  if (!stage || request.headers.get("sec-fetch-site") !== "same-origin")
    return new Response(null, { status: 400 });
  console.info("mpf_guest_funnel", { stage });
  return new Response(null, { status: 204 });
}
