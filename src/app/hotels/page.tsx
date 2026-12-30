import { stays, directions } from "@/lib/trip";
import { TripHeader } from "@/components/visit/TripHeader";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Hotels & Places to Stay | Midwest Pixel Fest 2027",
  description:
    "Plan your overnight stay in Emporia, Kansas for Midwest Pixel Fest, October 16–17, 2027. Browse local hotels and watch for official room-rate announcements.",
  path: "/hotels",
});
const faqs = [
  [
    "Is there an official PixelFest hotel rate?",
    "Not yet. No hotel partnership, room block or event discount has been confirmed. Any future event offer will be published here with its authorized booking link, dates, deadline and terms.",
  ],
  [
    "Which nights should I consider?",
    "The convention is planned for Saturday, October 16 and Sunday, October 17, 2027. Friday and Saturday nights may suit a full weekend visit; Sunday night may suit travelers leaving Monday. Exhibitors should check their load-in instructions when released.",
  ],
  [
    "Can I book a room now?",
    "You can check directly with a hotel for availability and public rates. Review cancellation terms before booking. A future PixelFest rate cannot be promised or automatically applied to an existing booking.",
  ],
  [
    "Does a hotel reservation include convention admission?",
    "No. Lodging and convention admission are separate reservations unless a future offer explicitly states otherwise.",
  ],
  [
    "Will there be a hotel shuttle?",
    "No hotel shuttle has been announced. Plan your transportation separately and check our travel page for confirmed event parking and arrival details.",
  ],
  [
    "How do I request an accessible room or confirm pet policies?",
    "Contact the hotel directly to discuss your specific needs and confirm room features, availability, fees and policies before reserving. Contact PixelFest separately for event accessibility questions.",
  ],
  [
    "Who handles hotel changes or refunds?",
    "The hotel or booking provider named on your confirmation handles room reservations, payment, changes and cancellations under the terms you selected. Midwest Pixel Fest does not currently take hotel bookings or payments.",
  ],
] as const;

export default function HotelsPage() {
  return (
    <>
      <TripHeader page="hotels" />
      <Container className="trip-body">
        <section id="local-hotels">
          <p className="trip-label">Independent lodging options</p>
          <h2>Compare local hotels</h2>
          <p>
            These are public hotel links. No festival room block, special rate
            or shuttle has been announced. Confirm availability, taxes and
            accessible room features with the property.
          </p>
          <div className="trip-grid">
            {stays.map((h) => (
              <article key={h.name}>
                <h3>{h.name}</h3>
                <p>{h.address}</p>
                <a href={"tel:+1" + h.phone.replaceAll("-", "")}>
                  Call {h.phone}
                </a>
                <a href={h.url}>Hotel website →</a>
                <a href={h.listing}>Visit Emporia listing →</a>
                <a href={directions(undefined, h.address)}>
                  Route to Webb Hall →
                </a>
              </article>
            ))}
          </div>
          <a className="trip-link" href="https://visitemporia.com/stay/">
            Browse all local lodging →
          </a>
        </section>
        <section id="event-rates" className="mt-10">
          <h2>Festival room blocks</h2>
          <p>
            We’ll post any approved rate, booking deadline and reservation link
            here. If you book independently, check cancellation terms first.
          </p>
          <Link className="trip-link" href="/schedule#updates">
            Get festival updates →
          </Link>
        </section>
        <section className="mt-16 grid gap-10 border-t border-line pt-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">
              Before you reserve
            </p>
            <h2 className="mt-3 font-display text-3xl uppercase text-paper">
              Plan a comfortable weekend.
            </h2>
            <ul className="mt-6 list-disc space-y-4 pl-5 leading-relaxed text-muted">
              <li>
                Confirm that your reservation is for{" "}
                <strong className="text-paper">Emporia, Kansas</strong>.
              </li>
              <li>
                Check the total including taxes, parking, pet charges and any
                other applicable fees.
              </li>
              <li>
                Read cancellation, deposit, minimum-stay and check-in
                requirements before paying.
              </li>
              <li>
                Ask the hotel about accessible room features, breakfast and
                other amenities that matter to your stay.
              </li>
              <li>
                Do not assume a hotel is within walking distance of the venue or
                that transportation is included.
              </li>
            </ul>
          </div>
          <aside className="border-l-2 border-gold bg-panel p-7">
            <h2 className="font-display text-2xl uppercase text-paper">
              Getting to Webb Hall
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              Our venue is Webb Hall inside the Emporia State University
              Memorial Union, 1331 Market St., Emporia, KS 66801.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Check the travel guide for venue updates and confirmed parking and
              arrival information.
            </p>
            <Link
              href="/travel"
              className="mt-5 inline-flex min-h-11 items-center font-semibold text-cyan underline underline-offset-4"
            >
              Travel & parking information →
            </Link>
          </aside>
        </section>

        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl uppercase text-paper sm:text-4xl">
            Hotel questions
          </h2>
          <div className="mt-7 divide-y divide-line border-y border-line">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-paper [&::-webkit-details-marker]:hidden">
                  {q}
                  <span
                    aria-hidden="true"
                    className="text-2xl text-cyan group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-4xl leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </section>
        <div className="mt-14 flex flex-col gap-6 border border-line bg-panel p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl uppercase text-paper">
              More than a convention weekend.
            </h2>
            <p className="mt-3 text-muted">
              Find local dining, shopping and things to do while you’re in town.
            </p>
          </div>
          <Link
            href="/visit-emporia"
            className="inline-flex min-h-12 items-center justify-center bg-cyan px-6 py-3 font-display uppercase tracking-wide text-ink hover:bg-gold"
          >
            Explore Emporia
          </Link>
        </div>
      </Container>
    </>
  );
}
