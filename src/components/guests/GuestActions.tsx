"use client";
import Link from "next/link";
import { getTicketAction } from "@/lib/tickets";
import { TicketCta } from "@/components/cta/TicketCta";
import type { GuestAction } from "@/lib/guest-path";
export function guestSignal(stage: GuestAction) {
  void fetch("/guests/activity", {
    method: "POST",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { "x-mpf-guest": stage },
    keepalive: true,
  }).catch(() => {});
}
export function GuestActions({ onLineup = false }: { onLineup?: boolean }) {
  return (
    <div className="guest-actions">
      <Link
        className="fest-ticket"
        href={onLineup ? "#updates" : "/guests#updates"}
        onClick={() => guestSignal("updates")}
      >
        Get guest updates
      </Link>
      <TicketCta
        className="guest-ticket"
        action={{
          ...getTicketAction(),
          href: "/tickets?utm_campaign=guest#compare",
        }}
        source="guests"
        onClick={() => guestSignal("tickets")}
      />
    </div>
  );
}
