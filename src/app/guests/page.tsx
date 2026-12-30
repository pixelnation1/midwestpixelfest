import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { GuestActions } from "@/components/guests/GuestActions";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";
import { createPageMetadata } from "@/lib/seo";
import { getAllGuests } from "@/content/guests";
import { site } from "@/lib/site";
import { listPublicGuestExperiences } from "@/lib/persistence/guest-experiences";
import "./guests.css";
export const dynamic = "force-dynamic";
export const metadata = createPageMetadata({
  title: "Guests & Creators | Midwest Pixel Fest 2027",
  description:
    "Follow official Midwest Pixel Fest guest announcements, plan signings and photos, or propose an appearance for October 16–17 at Webb Hall in Emporia, Kansas.",
  path: "/guests",
});
const links = [
  [
    "Autographs & photos",
    "Check signing fees, personal item rules and photo options before you head to the guest tables.",
    "/guests/autographs",
    "Plan a signing",
  ],
  [
    "Invited authors",
    "Explore readings, writing workshops and conversations with authors at the festival.",
    "/guests/authors",
    "Author program",
  ],
  [
    "Panels & events",
    "Check the weekend schedule as sessions are announced, or propose your own discussion.",
    "/schedule",
    "Weekend schedule",
  ],
];
export default async function GuestsPage() {
  const published = await listPublicGuestExperiences();
  const announced = [
    ...published.map((g) => ({
      slug: g.slug,
      name: g.display_name,
      role: g.role_label,
      bio: g.bio,
      image: g.image_url,
    })),
    ...getAllGuests().filter((g) => !published.some((p) => p.slug === g.slug)),
  ];
  return (
    <div className="guest-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guests", path: "/guests" },
        ])}
      />
      <section className="guest-hero">
        <Image
          src="/images/guests/panel-microphone.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <Container className="relative">
          <p className="guest-label">{site.dateLabel} · Emporia, KS</p>
          <h1>
            Guests <span>&amp; creators</span>
          </h1>
          <p>
            {announced.length
              ? "Explore the official lineup for Midwest Pixel Fest at Webb Hall. Check each guest’s profile for scheduled appearances."
              : "Our first guest announcements are still ahead. Join the Midwest Pixel Fest email list to find out who’s coming to Webb Hall."}
          </p>
          <GuestActions onLineup />
          <Link href="#appear" className="guest-invite">
            Talent &amp; booking agents ↓
          </Link>
        </Container>
      </section>
      <Container>
        {announced.length > 0 && (
          <section className="guest-block" id="lineup">
            <p className="guest-label">Official lineup</p>
            <h2>Featured guests</h2>
            <div className="guest-lineup">
              {announced.map((g) => (
                <Link key={g.slug} href={"/guests/" + g.slug}>
                  {g.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={g.image} alt="" loading="lazy" />
                  ) : (
                    <span aria-hidden="true">{g.name.slice(0, 1)}</span>
                  )}
                  <div>
                    <p className="guest-label">{g.role}</p>
                    <h3>{g.name}</h3>
                    <p className="line-clamp-3">{g.bio}</p>
                    <b>View profile →</b>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
        <section className="guest-block">
          <h2>Plan your weekend</h2>
          <div className="guest-grid">
            {links.map(([title, body, path, label]) => (
              <Link href={path} key={path}>
                <h3>{title}</h3>
                <p>{body}</p>
                <b>{label} →</b>
              </Link>
            ))}
          </div>
          <p>
            Convention admission and paid guest experiences are separate. A pass
            doesn’t guarantee a meeting, signature or photo.
          </p>
        </section>
        <section id="appear" className="guest-block guest-split">
          <div>
            <p className="guest-label">Talent &amp; representation</p>
            <h2>Appear at Pixel Fest</h2>
            <p>
              Bring fans behind the scenes of a favorite game, lead a live voice
              acting demo or host a creator Q&amp;A at{" "}
              <Link href="/travel">Webb Hall, Emporia State University</Link>.
            </p>
            <p>
              Share your availability, credits and appearance needs. We review
              proposals before discussing invitations and terms.
            </p>
            <div className="guest-actions">
              <Link href="/guests/inquiry" className="fest-ticket">
                Propose an appearance
              </Link>
              <Link href="/guests/inquiry?track=agency">
                Represent a guest →
              </Link>
            </div>
          </div>
          <div className="guest-choices">
            <h3>Choose your path</h3>
            {[
              ["Actors", "/guests/inquiry?track=actor"],
              ["Voice talent", "/guests/inquiry?track=voice"],
              [
                "Artists, streamers & creators",
                "/guests/inquiry?track=creator",
              ],
              ["Authors & workshop leaders", "/guests/inquiry?track=author"],
              ["Panel proposals", "/panels/submit"],
              ["Selling books, art or merchandise", "/vendors"],
              ["Press & media", "/press"],
            ].map(([title, path]) => (
              <Link key={path} href={path}>
                {title}
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="guest-block guest-split" id="updates">
          <div>
            <p className="guest-label">Festival email list</p>
            <h2>Get guest announcements</h2>
            <p>
              Hear about new guests, signing schedules and festival news. You
              can also follow <Link href="/news">official announcements</Link>.
            </p>
          </div>
          <NewsletterForm />
        </section>
      </Container>
    </div>
  );
}
