"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  channel,
  campaign,
  section,
  type CheckoutType,
  type Stage,
} from "@/lib/promotion";

export function referral() {
  const key = "mpf-source";
  const current = new URLSearchParams(location.search).get("utm_source");
  try {
    if (current) sessionStorage.setItem(key, channel(current));
    return channel(sessionStorage.getItem(key));
  } catch {
    return channel(current);
  }
}
function currentCampaign() {
  const params = new URLSearchParams(location.search);
  const tag = campaign(params.get("utm_campaign"));
  try {
    if (tag) sessionStorage.setItem("mpf-campaign", tag);
    else if (params.has("utm_source") || params.has("utm_campaign"))
      sessionStorage.removeItem("mpf-campaign");
    return campaign(sessionStorage.getItem("mpf-campaign"));
  } catch {
    return tag;
  }
}
export function signal(stage: Stage, selection?: CheckoutType) {
  const tag = currentCampaign();
  void fetch("/festival-activity", {
    method: "POST",
    keepalive: true,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: {
      "x-mpf-stage": stage,
      ...(tag ? { "x-mpf-campaign": tag } : {}),
      ...(selection ? { "x-mpf-selection": selection } : {}),
      "x-mpf-page": section(location.pathname),
      "x-mpf-source": referral(),
    },
  }).catch(() => {});
}
export function FestivalSignals() {
  const path = usePathname();
  useEffect(() => {
    referral();
    currentCampaign();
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
