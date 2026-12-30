import { DayGuide } from "@/components/floor-map/DayGuide";
import { weekendEvents } from "@/lib/weekend-events";
import { TripHeader } from "@/components/visit/TripHeader";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FloorMapExplorer } from "@/components/floor-map/FloorMapExplorer";
import { listPublicFloorMaps } from "@/lib/persistence/floor-maps";
import { createPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Floor Map & Convention Day Guide | Midwest Pixel Fest 2027",
  description:
    "Find Webb Hall, search festival activities and services, save stops and download your Midwest Pixel Fest 2027 day plan. Booth locations follow layout approval.",
  path: "/floor-map",
});

export default async function FloorMapPage() {
  const [maps, events] = await Promise.all([
    listPublicFloorMaps(),
    weekendEvents(),
  ]);
  return (
    <div className="trip-guide !py-0">
      <TripHeader page="floor-map" />

      <section id="floor" className="bg-ink py-12 sm:py-16">
        <Container>
          {maps.length > 0 && <FloorMapExplorer maps={maps} />}
          <DayGuide events={events} mapped={maps.length > 0} />
        </Container>
      </section>

      <section className="border-t border-line bg-ink-2 py-14 sm:py-20">
        <Container>
          <p className="font-pixel text-[11px] uppercase tracking-widest text-cyan">
            Keep planning
          </p>
          <h2 className="mt-4 font-display text-4xl uppercase tracking-wide text-paper">
            Your weekend, your adventure.
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            Browse confirmed exhibitors, review travel information and check our
            accessibility guide before the event. The official map will be
            updated if room or booth arrangements change.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {[
              { href: "/exhibitors", label: "Exhibitor Directory" },
              { href: "/attendee-services", label: "Accessibility & Services" },
              { href: "/travel", label: "Travel & Parking" },
              { href: "/first-timers-guide", label: "First-Timer's Guide" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center border border-cyan/45 px-5 py-3 font-display text-sm uppercase tracking-wider text-cyan hover:border-gold hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
