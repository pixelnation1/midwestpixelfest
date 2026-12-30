import { sponsorshipPackages } from "@/lib/sponsorships";
export function POST(request: Request) {
  const tier = request.headers.get("x-mpf-tier");
  if (
    request.headers.get("sec-fetch-site") !== "same-origin" ||
    !tier ||
    !["unsure", "unselected", ...sponsorshipPackages.map((p) => p.id)].includes(
      tier,
    )
  )
    return new Response(null, { status: 400 });
  console.info("mpf_sponsor_funnel", { stage: "started", tier });
  return new Response(null, { status: 204 });
}
