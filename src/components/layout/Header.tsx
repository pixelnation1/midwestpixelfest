"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SiteLogo } from "@/components/brand/SiteLogo";
import { TicketCta } from "@/components/cta/TicketCta";
import { Container } from "@/components/ui/Container";
import { getTicketAction } from "@/lib/tickets";
import { site } from "@/lib/site";

const groups = [
  [
    "Experiences",
    [
      ["Explore the fest", "/#explore"],
      ["Gaming", "/gaming"],
      ["Free play", "/gaming#free-play"],
      ["Trading cards", "/gaming#tcg"],
      ["Tabletop", "/gaming#tabletop"],
      ["Tournaments", "/tournaments"],
      ["Cosplay", "/cosplay"],
      ["Cosplay contest", "/cosplay/contest"],
      ["Panels & workshops", "/panels"],
    ],
  ],
  [
    "Guests",
    [
      ["Special guests", "/guests"],
      ["Authors", "/guests/authors"],
      ["Autographs & photo ops", "/guests/autographs"],
      ["Guest inquiries", "/guests/inquiry"],
    ],
  ],
  [
    "Marketplace",
    [
      ["Exhibitors & Artist Alley", "/exhibitors"],
      ["Vendor pricing", "/vendors"],
      ["Apply to exhibit", "/vendors/apply"],
      ["Merchandise", "/merch"],
      ["Grading services", "/grading-services"],
    ],
  ],
  [
    "Get involved",
    [
      ["Vendors & artists", "/vendors"],
      ["Sponsors", "/sponsors"],
      ["Guest inquiries", "/guests/inquiry"],
      ["Propose a panel", "/panels/submit"],
      ["Volunteer", "/volunteer"],
      ["Press", "/press"],
    ],
  ],
  [
    "Plan your visit",
    [
      ["Attendee information", "/info"],
      ["First-time visitors", "/first-timers-guide"],
      ["Directions & parking", "/travel"],
      ["Hotels", "/hotels"],
      ["Visit Emporia", "/visit-emporia"],
      ["Accessibility", "/attendee-services"],
      ["Floor map & day guide", "/floor-map"],
      ["FAQ", "/faq"],
      ["News", "/news"],
      ["About us", "/about"],
      ["Contact", "/contact"],
    ],
  ],
] as const;

export function Header() {
  const path = usePathname();
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  function close() {
    setMobile(false);
    setActive("");
  }

  useEffect(() => {
    if (!active && !mobile) return;
    function outside(e: Event) {
      if (e.target instanceof Node && !header.current?.contains(e.target))
        close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (active) {
        setActive("");
        trigger.current?.focus();
      } else {
        close();
        toggle.current?.focus();
      }
    }
    const screen = matchMedia("(min-width: 1024px)");
    screen.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    window.addEventListener("popstate", close);
    return () => {
      screen.removeEventListener("change", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      window.removeEventListener("popstate", close);
    };
  }, [active, mobile]);

  return (
    <header
      ref={header}
      className="sticky top-0 z-50 border-b border-white/15 bg-[#09091d]"
    >
      <Container className="flex h-16 items-center gap-3 lg:h-20 lg:gap-6">
        <Link
          href="/"
          onClick={close}
          aria-label={site.name + " home"}
          className="shrink-0"
        >
          <SiteLogo priority />
        </Link>
        <div className="ml-auto flex items-center gap-4 lg:order-last lg:ml-0">
          <TicketCta
            action={
              path === "/tickets"
                ? { ...getTicketAction(), href: "#checkout" }
                : undefined
            }
            source="header"
            onClick={close}
            className="fest-ticket"
          />
          <button
            ref={toggle}
            type="button"
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            aria-label={mobile ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center lg:hidden"
            onClick={() => (mobile ? close() : setMobile(true))}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d={mobile ? "M4 4l16 16M4 20L20 4" : "M2 5h20M2 12h20M2 19h20"}
              />
            </svg>
          </button>
        </div>
        <div
          id="mobile-menu"
          className={
            (mobile ? "block" : "hidden") +
            " absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-line bg-[#09091d] px-5 pb-5 lg:static lg:block lg:max-h-none lg:flex-1 lg:overflow-visible lg:border-none lg:p-0"
          }
        >
          <nav
            aria-label="Primary"
            className="flex flex-col font-semibold lg:flex-row lg:items-center lg:justify-center lg:gap-5 xl:gap-9"
          >
            <Link
              href="/tickets"
              onClick={close}
              className="py-4 text-gold lg:hidden"
            >
              Tickets
            </Link>
            {groups.map(([name, items], i) => (
              <div
                key={name}
                className="relative border-t border-line lg:border-0"
                onBlur={(e) => {
                  if (
                    !mobile &&
                    !e.currentTarget.contains(e.relatedTarget) &&
                    active === name
                  )
                    setActive("");
                }}
              >
                <button
                  type="button"
                  aria-expanded={active === name}
                  aria-controls={"festival-nav-" + i}
                  className="flex min-h-12 w-full items-center justify-between gap-2 whitespace-nowrap text-base hover:text-gold aria-expanded:text-gold"
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    setActive(active === name ? "" : name);
                  }}
                >
                  {name}
                  <svg
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    className={active === name ? "rotate-180" : ""}
                    aria-hidden="true"
                  >
                    <path
                      d="M1 1l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      fill="none"
                    />
                  </svg>
                </button>
                <div
                  id={"festival-nav-" + i}
                  hidden={active !== name}
                  className="bg-[#15152f] p-2 lg:absolute lg:left-1/2 lg:top-full lg:max-h-[calc(100dvh-5rem)] lg:w-60 lg:-translate-x-1/2 lg:overflow-y-auto lg:border lg:border-white/20 lg:shadow-2xl"
                >
                  {items.map(([label, href]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={close}
                      aria-current={path === href ? "page" : undefined}
                      className="flex min-h-11 items-center px-3 text-sm hover:bg-white/10 hover:text-gold aria-[current=page]:text-cyan"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <Link
              href="/schedule"
              onClick={close}
              className="border-t border-line py-4 hover:text-gold lg:border-0"
            >
              Schedule
            </Link>
          </nav>
        </div>
      </Container>
    </header>
  );
}
