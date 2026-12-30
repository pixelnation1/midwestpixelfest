import {JsonLd} from "@/components/seo/JsonLd";
import {buildSiteGraphJsonLd} from "@/lib/structured-data";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Hero } from "@/components/home/Hero";
import { Container } from "@/components/ui/Container";
import { ArcadeCountdown } from "@/components/retro/ArcadeCountdown";
import { getAllGuests } from "@/content/guests";
import { formatNewsDate, getLatestNews } from "@/content/news";
import {
  listPublishedVendors,
  listPublishedSponsors,
} from "@/lib/persistence/directory";
import { listPublicGuestExperiences } from "@/lib/persistence/guest-experiences";
import { getPublicSponsorCards } from "@/lib/sponsor-ops/directory";
import {
  getVendorPrimaryCta,
  vendorPricing,
  foundingVendorDeadlineLabel,
  foundingVendorDeadline,
} from "@/lib/vendors";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import "./festival.css";

export const metadata = createPageMetadata({
  title: site.defaultTitle,
  description: site.description,
  path: "/",
});

export const dynamic = "force-dynamic";

const experiences = [
  [
    "Arcade & consoles",
    "/gaming",
    "gaming/arcade-cabinet-controls",
    "Explore retro games and modern multiplayer.",
  ],
  [
    "Cosplay",
    "/cosplay",
    "cosplay/cosplay-character-mix",
    "Plan a costume or follow the contest.",
  ],
  [
    "Trading cards",
    "/gaming#tcg",
    "tcg/mtg-match",
    "Bring your binder and find your next trade.",
  ],
  [
    "Artist Alley & vendors",
    "/exhibitors",
    "vendors/collectible-figurines",
    "Discover independent art and collectibles.",
  ],
  [
    "Tabletop",
    "/gaming#tabletop",
    "tabletop/tabletop-dice-session",
    "Find a table for board games and RPGs.",
  ],
  [
    "Panels & workshops",
    "/panels",
    "guests/panel-microphone",
    "Meet creators or pitch your own session.",
  ],
] as const;

async function Lineup() {
  const [guests, vendors] = await Promise.all([
    listPublicGuestExperiences(),
    listPublishedVendors(),
  ]);
  const talent = [
    ...guests.map((g) => ({
      name: g.display_name,
      slug: g.slug,
      role: g.role_label,
    })),
    ...getAllGuests().filter((g) => !guests.some((t) => t.slug === g.slug)),
  ];
  if (!talent.length && !vendors.length) return null;
  return (
    <section className="fest-block border-b border-line">
      <p className="fest-label">Confirmed for 2027</p>
      <h2>Meet the lineup</h2>
      <div className="fest-list">
        {talent.slice(0, 3).map((g) => (
          <Link key={g.slug} href={"/guests/" + g.slug}>
            <small>{g.role}</small>
            {g.name} →
          </Link>
        ))}
        {vendors.slice(0, 3).map((v) => (
          <Link key={v.id} href={"/exhibitors/" + v.id}>
            <small>{v.exhibitorType}</small>
            {v.displayName} →
          </Link>
        ))}
      </div>
    </section>
  );
}

async function Supporters() {
  const published = await listPublishedSponsors();
  const partners = published.length ? published : getPublicSponsorCards();
  if (!partners.length) return null;
  return (
    <section className="fest-block">
      <h2>Our partners</h2>
      <div className="fest-list">
        {partners.map((s, i) => (
          <Link key={s.displayName + i} href="/sponsors#our-sponsors">
            {s.logo &&
              (s.logo.startsWith("https://") || /^\/(?!\/)/.test(s.logo)) && (
                <Image
                  src={s.logo}
                  referrerPolicy="no-referrer"
                  unoptimized
                  width={140}
                  height={70}
                  className="mb-3 h-16 w-auto max-w-full object-contain"
                  alt=""
                />
              )}
            <small>{s.levelLabel}</small>
            {s.displayName}
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const [latest, ...more] = getLatestNews(3);
  const vendor = getVendorPrimaryCta();
  const founding =
    new Date().toLocaleDateString("sv-SE", { timeZone: "America/Chicago" }) <=
    foundingVendorDeadline;
  const rate = founding ? "founding" : "regular";
  return (
    <div className="festival">
      <JsonLd data={buildSiteGraphJsonLd()}/>
      <Hero />
      <Container>
        <nav className="fest-shortcuts" aria-label="Participate">
          <Link href="/vendors">
            Vendors & artists <span aria-hidden="true">→</span>
          </Link>
          <Link href="/sponsors">
            Sponsor the fest <span aria-hidden="true">→</span>
          </Link>
          <Link href="/guests/inquiry">
            Guest inquiries <span aria-hidden="true">→</span>
          </Link>
        </nav>
        <div className="fest-headline">
          <strong>Latest news</strong>
          <Link href={"/news/" + latest.slug}>{latest.title} →</Link>
          <Link href="/news" className="fest-more">
            All news →
          </Link>
        </div>
        <Suspense fallback={null}>
          <Lineup />
        </Suspense>
        <section id="explore" className="fest-block scroll-mt-20">
          <p className="fest-label">Explore the fest</p>
          <div className="fest-heading">
            <h2>Choose your adventure</h2>
            <Link href="/schedule">Weekend schedule →</Link>
          </div>
          <div className="fest-grid">
            {experiences.map(([name, href, photo, body]) => (
              <Link key={name} href={href}>
                <Image
                  fill
                  src={"/images/" + photo + ".jpg"}
                  alt=""
                  sizes="(min-width: 1000px) 405px, (min-width: 640px) 48vw, 100vw"
                />
                <h3>
                  {name} <span aria-hidden="true">→</span>
                </h3>
                <p>{body}</p>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">
            A preview of our inaugural weekend. We’ll post confirmed games,
            appearances and times on the schedule.
          </p>
        </section>
      </Container>
      <section className="fest-visit">
        <Container className="grid items-center gap-9 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="fest-label">October 16–17, 2027 · Emporia, Kansas</p>
            <h2>Bring your whole crew</h2>
            <p className="fest-text">
              Introduce the kids to the games you grew up on, trade cards with a
              new friend, or come in costume together. Kids 12 and under get in
              free with a paid adult.
            </p>
            <p className="mt-5 font-semibold">
              Webb Hall · ESU Memorial Union · 1331 Market St.
            </p>
            <div className="fest-links">
              <Link href="/first-timers-guide">First time here? →</Link>
              <Link href="/floor-map">Floor map & day guide →</Link>
              <Link href="/travel">Directions →</Link>
              <Link href="/hotels">Hotels →</Link>
              <Link href="/about">Meet the team →</Link>
              <Link href="/tickets">Get tickets →</Link>
            </div>
          </div>
          <ArcadeCountdown />
        </Container>
      </section>
      <Container>
        <section id="participate" className="fest-block scroll-mt-20">
          <p className="fest-label">Get involved</p>
          <h2>Be part of year one</h2>
          <div className="fest-join">
            <article>
              <h3>Vendors & artists</h3>
              <p>
                Artist Alley tables start at ${vendorPricing.artistAlley[rate]}{" "}
                and standard booths at ${vendorPricing.standard10x10[rate]}.{" "}
                {founding && (
                  <>
                    Founding rates are planned through{" "}
                    {foundingVendorDeadlineLabel()}, subject to availability.
                  </>
                )}
              </p>
              <Link href={vendor.href}>
                {vendor.mode === "apply" ? "Apply to exhibit" : vendor.label} →
              </Link>
              <Link href="/vendors">Booth pricing & details</Link>
            </article>
            <article>
              <h3>Sponsors</h3>
              <p>
                Support the first festival with a community sponsorship from
                $250, or talk with us about a custom partnership for your
                business.
              </p>
              <Link href="/sponsors">Compare packages →</Link>
              <Link href="/sponsors/inquiry">Contact our team</Link>
            </article>
            <article>
              <h3>Guests & creators</h3>
              <p>
                Represent a performer, write books or have a skill to teach?
                Introduce your work to our team or propose a panel for the
                weekend.
              </p>
              <Link href="/guests/inquiry">Guest inquiry →</Link>
              <Link href="/panels/submit">Propose a panel</Link>
            </article>
          </div>
          <div className="fest-links">
            <Link href="/guests">Guest announcements →</Link>
            <Link href="/exhibitors">Exhibitor directory →</Link>
            <Link href="/volunteer">Volunteer →</Link>
          </div>
        </section>
        <Suspense fallback={null}>
          <Supporters />
        </Suspense>
        <div id="updates" className="fest-bottom scroll-mt-20">
          <section>
            <p className="fest-label">Festival news</p>
            <h2>From the team</h2>
            {[latest, ...more].map((n) => (
              <Link key={n.slug} href={"/news/" + n.slug}>
                <time dateTime={n.publishedAt}>
                  {formatNewsDate(n.publishedAt)}
                </time>
                {n.title} →
              </Link>
            ))}
          </section>
          <section>
            <p className="fest-label">Email updates</p>
            <h2 id="alerts" className="scroll-mt-28">Get lineup alerts</h2>
            <p className="mb-6 mt-3 text-muted">
              Hear about guest announcements, exhibitors and tournament signups.
            </p>
            <NewsletterForm />
          </section>
        </div>
      </Container>
    </div>
  );
}
