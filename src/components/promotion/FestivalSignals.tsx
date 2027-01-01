"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  channel,
  landingChannel,
  campaign,
  section,
  type CheckoutType,
  type Stage,
} from "@/lib/promotion";

let firstReferral = true;
export function referral() {
  const key = "mpf-source";
  const current = landingChannel(location.search, document.referrer);
  try {
    const params = new URLSearchParams(location.search);
    if (current && (firstReferral || params.has("utm_source") || current === "paid")) {
      sessionStorage.setItem(key, current);
      if (!params.has("utm_campaign")) sessionStorage.removeItem("mpf-campaign");
    }
    firstReferral = false;
    return channel(sessionStorage.getItem(key));
  } catch {
    return current ?? "direct";
  }
}
function currentCampaign() {
  const params = new URLSearchParams(location.search);
  const tag = campaign(params.get("utm_campaign"));
  try {
    if (tag) sessionStorage.setItem("mpf-campaign", tag);
    else if (params.has("utm_source") || params.has("utm_campaign") || landingChannel(location.search, "") === "paid")
      sessionStorage.removeItem("mpf-campaign");
    return campaign(sessionStorage.getItem("mpf-campaign"));
  } catch {
    return tag;
  }
}
// Record only public profile slugs. Resolve against the published directory on the server.
function partnerId() {
  const params = new URLSearchParams(location.search);
  const slug = params.get("exhibitor");
  const key = "mpf-exhibitor";
  const valid = slug && /^[a-zA-Z0-9_-]{1,80}$/.test(slug) &&
    location.pathname === "/exhibitors/" + slug && params.get("utm_campaign") === "vendor";
  try {
    if (valid) sessionStorage.setItem(key, slug);
    else if (slug || params.has("utm_source") || params.has("utm_campaign") ||
      landingChannel(location.search, "") === "paid") sessionStorage.removeItem(key);
    return sessionStorage.getItem(key);
  } catch {
    return valid ? slug : null;
  }
}
export function signal(stage: Stage, selection?: CheckoutType) {
  const source = referral();
  const partner = partnerId();
  const tag = currentCampaign();
  void fetch("/festival-activity", {
    method: "POST",
    keepalive: true,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: {
      "x-mpf-stage": stage,
      ...(partner && tag === "vendor" ? { "x-mpf-exhibitor": partner } : {}),
      ...(tag ? { "x-mpf-campaign": tag } : {}),
      ...(selection ? { "x-mpf-selection": selection } : {}),
      "x-mpf-page": section(location.pathname),
      "x-mpf-source": source,
    },
  }).catch(() => {});
}
export function FestivalSignals() {
  const path = usePathname();
  useEffect(() => {
    referral();
    currentCampaign();
    const ref = partnerId();
    if (ref && path === "/exhibitors/" + ref && new URLSearchParams(location.search).get("exhibitor") === ref)
      signal("exhibitor_visit");
    if (path === "/tickets") signal("ticket_page");
    function click(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const a = event.target.closest("a");
      if (a?.protocol === "mailto:" && a.closest("[data-email-inquiry]"))
        signal("inquiry_email_click");
      if (a?.origin === location.origin) {
        if (path === "/vendors" && a.pathname.startsWith("/vendors/apply/"))
          signal("vendor_apply_click");
        if (path === "/sponsors" && a.pathname === "/sponsors/inquiry")
          signal("sponsor_inquiry_click");
        if (path === "/sponsors" && a.pathname === "/sponsors/prospectus.pdf")
          signal("prospectus_click");
      }
      if (
        a &&
        a.origin === location.origin &&
        a.pathname === "/tickets" &&
        path !== "/tickets"
      )
        signal("ticket_link");
    }
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [path]);
  return null;
}
