import { TripHeader } from "@/components/visit/TripHeader";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { VisitDirectory } from "@/components/visit/VisitDirectory";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Visit Emporia | Things to Do During Midwest Pixel Fest 2027",
  description:
    "Make a weekend of Midwest Pixel Fest 2027. Explore Emporia, Kansas: downtown restaurants, shops, gaming, family-friendly attractions, local arts, free zoo admission and parks.",
  path: "/visit-emporia",
});

const weekend = [
  {
    day: "Friday",
    eyebrow: "Welcome to the city",
    title: "Get settled. Explore downtown.",
    body: "Arriving the night before? Take a stroll on Commercial Street, discover independent shops, and find somewhere local to eat.",
    destination: "/visit-emporia#explore",
    label: "Find downtown favorites",
  },
  {
    day: "Saturday",
    eyebrow: "Convention day",
    title: "Play all day. Keep exploring.",
    body: "Enjoy your time at Midwest Pixel Fest, then make a night of it with dinner, a theatre calendar check, or an extra round of games.",
    destination: "/schedule",
    label: "See festival plans",
  },
  {
    day: "Sunday",
    eyebrow: "One more adventure",
    title: "Coffee, wildlife & the ride home.",
    body: "Before you head out, try a downtown breakfast or take the family to the zoo or a local park. Check each stop's Sunday hours first.",
    destination: "/visit-emporia#explore",
    label: "Browse the city",
  },
];

const localGuides = [
  {
    title: "Visit Emporia",
    description:
      "The area's official visitor resource for dining, attractions, lodging and events.",
    href: "https://visitemporia.com/",
    action: "Explore the visitors guide",
  },
  {
    title: "Emporia Main Street",
    description:
      "Find downtown businesses, local happenings and the people who keep Commercial Street vibrant.",
    href: "https://emporiamainstreet.com/explore/visit-downtown-emporia/",
    action: "Discover downtown",
  },
];

export default function VisitEmporiaPage() {
  return (
    <div className="trip-guide !py-0">
      <TripHeader page="visit-emporia" />

      <section className="border-b border-line bg-ink-2">
        <Container className="py-8">
          <p className="max-w-5xl text-sm leading-relaxed text-muted sm:text-base">
            Webb Hall is inside ESU Memorial Union at 1331 Market St., Emporia,
            KS 66801. For official event arrival details, use our{" "}
            <Link
              href="/travel"
              className="text-cyan underline underline-offset-4"
            >
              Travel page
            </Link>
            .
          </p>
        </Container>
      </section>

      <section id="explore" className="scroll-mt-24 bg-ink py-14 sm:py-20">
        <Container>
          <p className="font-pixel text-[11px] uppercase tracking-[.18em] text-gold">
            Your guide to Emporia
          </p>
          <div className="mb-8 mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl uppercase tracking-wide text-paper sm:text-6xl">
              Explore beyond the fest.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
              Browse genuine local visitor stops, filter by what you enjoy, and
              open directions for the places you want to visit.
            </p>
          </div>
          <VisitDirectory />
        </Container>
      </section>

      <section className="border-y border-line bg-[#121023] py-14 sm:py-20">
        <Container>
          <div className="mb-7">
            <p className="font-pixel text-[11px] uppercase tracking-[.18em] text-cyan">
              Make a weekend of it
            </p>
            <h2 className="mt-3 font-display text-4xl uppercase tracking-wide text-paper sm:text-5xl">
              Three days. Plenty to discover.
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
              Use these ideas to build your own itinerary. Check operating hours
              and event programming before making plans.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {weekend.map((day, index) => (
              <article
                key={day.day}
                className="flex h-full flex-col border border-line bg-panel p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-pixel text-[11px] uppercase tracking-widest text-cyan">
                    {day.eyebrow}
                  </p>
                  <span className="font-display text-3xl text-magenta">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-3xl uppercase tracking-wide text-gold">
                  {day.day}
                </h3>
                <h4 className="mt-2 font-display text-xl uppercase tracking-wide text-paper">
                  {day.title}
                </h4>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                  {day.body}
                </p>
                <Link
                  href={day.destination}
                  className="mt-7 inline-flex min-h-11 items-center font-display text-sm uppercase tracking-widest text-cyan hover:text-gold"
                >
                  {day.label}{" "}
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-14 sm:py-20">
        <Container>
          <p className="font-pixel text-[11px] uppercase tracking-[.17em] text-gold">
            Go deeper
          </p>
          <h2 className="mt-3 font-display text-4xl uppercase tracking-wide text-paper sm:text-5xl">
            Explore with the local experts.
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            Local tourism teams maintain more complete business directories,
            events and opening information. Find even more options through these
            resources.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {localGuides.map((guide) => (
              <div
                key={guide.href}
                className="flex flex-col border border-cyan/20 bg-panel p-6"
              >
                <h3 className="font-display text-2xl uppercase tracking-wide text-paper">
                  {guide.title}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">
                  {guide.description}
                </p>
                <a
                  href={guide.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center font-display text-sm uppercase tracking-widest text-cyan hover:text-gold"
                >
                  {guide.action}{" "}
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            ))}
          </div>
          <div className="mt-9 border-l-4 border-gold bg-panel px-5 py-5">
            <p className="font-display text-xl uppercase tracking-wide text-paper">
              Visiting for PixelFest?
            </p>
            <p className="mt-2 leading-relaxed text-muted">
              Any future convention-weekend discounts or official business
              partnerships will be announced only after they&apos;re confirmed.
              Businesses featured here are independent suggestions, not
              endorsers of the event.
            </p>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/travel"
              className="inline-flex min-h-11 items-center justify-center bg-magenta px-5 py-3 font-display text-sm uppercase tracking-widest text-ink"
            >
              Hotels & travel
            </Link>
            <Link
              href="/first-timers-guide"
              className="inline-flex min-h-11 items-center justify-center border border-cyan px-5 py-3 font-display text-sm uppercase tracking-widest text-cyan"
            >
              First-timer&apos;s guide
            </Link>
            <Link
              href="/info"
              className="inline-flex min-h-11 items-center justify-center border border-line px-5 py-3 font-display text-sm uppercase tracking-widest text-paper"
            >
              All attendee info
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
