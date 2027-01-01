export const cards = {
  festival: ["MIDWEST", "PIXEL FEST"],
  tickets: ["TICKETS", "& PASSES"],
  guests: ["GUESTS", "& CREATORS"],
  exhibitors: ["MEET THE", "EXHIBITORS"],
  vendors: ["VENDORS", "& ARTISTS"],
  sponsors: ["SPONSOR", "THE FEST"],
  news: ["FESTIVAL", "NEWS"],
  schedule: ["PLAN YOUR", "WEEKEND"],
  gaming: ["GAMING", "& FREE PLAY"],
  cosplay: ["COSPLAY", "& CONTEST"],
  tournaments: ["TOURNAMENT", "CENTRAL"],
  panels: ["PANELS &", "WORKSHOPS"],
  travel: ["PLAN YOUR", "TRIP"],
} as const;
export function section(path: string): keyof typeof cards {
  const name = path.split("/")[1];
  if (name === "exhibitor-kit") return "exhibitors";
  if (
    [
      "hotels",
      "floor-map",
      "visit-emporia",
      "info",
      "first-timers-guide",
      "attendee-services",
    ].includes(name)
  )
    return "travel";
  return Object.hasOwn(cards, name) ? (name as keyof typeof cards) : "festival";
}
export const sources = [
  "facebook",
  "instagram",
  "threads",
  "tiktok",
  "youtube",
  "email",
  "partner",
  "qr",
  "share",
  "google",
  "bing",
  "paid",
  "direct",
] as const;
export function channel(value: string | null) {
  return sources.find((s) => s === value?.toLowerCase()) ?? "direct";
}
// Retain a broad channel only. Never send referrer URLs or click IDs.
export function landingChannel(search: string, referrer: string) {
  const params = new URLSearchParams(search);
  if (params.has("gclid") || params.has("msclkid") ||
      /^(cpc|ppc|paid|paid_search)$/i.test(params.get("utm_medium") ?? ""))
    return "paid" as const;
  if (params.has("utm_source")) return channel(params.get("utm_source"));
  try {
    const host = new URL(referrer).hostname;
    if (host === "www.google.com" || host === "google.com") return "google" as const;
    if (host === "www.bing.com" || host === "bing.com") return "bing" as const;
  } catch {
    // Missing or invalid referrer.
  }
  return null;
}

export const stages = [
  "exhibitor_visit",
  "vendor_form_success",
  "sponsor_form_success",
  "inquiry_email_click",
  "booth_estimate",
  "vendor_apply_click",
  "sponsor_compare",
  "benefit_search",
  "prospectus_click",
  "sponsor_inquiry_click",
  "ticket_link",
  "ticket_page",
  "pass_selected",
  "group_plan",
  "plan_opened",
  "plan_review",
  "weekend_swap",
  "ticketleap_click",
  "signup_started",
  "caption_copied",
  "link_copied",
  "shared",
] as const;
export type Stage = (typeof stages)[number];
export const checkoutTypes = [
  "quick",
  "single",
  "weekend",
  "family",
  "mixed",
  "kids",
] as const;
export type CheckoutType = (typeof checkoutTypes)[number];
export function readSignal(
  headers: Headers,
): {
  stage: Stage;
  page: string;
  source: (typeof sources)[number];
  selection?: CheckoutType;
  campaign?: (typeof campaigns)[number];
} | null {
  const stage = stages.find((s) => s === headers.get("x-mpf-stage"));
  const page = headers.get("x-mpf-page") ?? "";
  const source = headers.get("x-mpf-source");
  if (
    !stage ||
    !Object.hasOwn(cards, page) ||
    !source ||
    channel(source) !== source
  )
    return null;
  if ((stage === "exhibitor_visit" && page !== "exhibitors") ||
      (stage === "vendor_form_success" && page !== "vendors") ||
      (stage === "sponsor_form_success" && page !== "sponsors") ||
      (stage === "ticketleap_click" && page !== "tickets")) return null;
  const raw = headers.get("x-mpf-campaign");
  const tag = campaign(raw);
  if (raw !== null && (!tag || raw !== tag)) return null;
  const context = tag ? { campaign: tag } : {};
  const kind = headers.get("x-mpf-selection");
  if (kind !== null) {
    const selection = checkoutTypes.find((t) => t === kind);
    if (!selection || stage !== "ticketleap_click" || page !== "tickets")
      return null;
    return { stage, page, source, selection, ...context };
  }
  return { stage, page, source, ...context };
}

export const campaigns = [
  "group",
  "invite",
  "family",
  "guest",
  "news",
  "weekend",
  "launch",
  "vendor",
  "sponsor",
] as const;
export function campaign(value: string | null) {
  return campaigns.find((c) => c === value?.toLowerCase());
}
