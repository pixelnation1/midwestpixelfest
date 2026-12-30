// Count an application start once per form mount. No visitor IDs or form data.
export function POST(request: Request) {
  const channel = request.headers.get("x-mpf-channel");
  if (
    request.headers.get("sec-fetch-site") !== "same-origin" ||
    !channel ||
    !["vendor", "artist", "cosplay"].includes(channel)
  ) {
    return new Response(null, { status: 400 });
  }
  console.info("mpf_vendor_funnel", { stage: "started", channel });
  return new Response(null, { status: 204 });
}
