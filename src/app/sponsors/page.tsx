import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SponsorDirectory } from "@/components/sponsors/SponsorDirectory";
import { LevelExplorer } from "@/components/sponsors/LevelExplorer";
import { TrackPageEvent } from "@/components/seo/TrackPageEvent";
import { JsonLd } from "@/components/seo/JsonLd";
import { EventCta } from "@/components/cta/EventCta";
import { ANALYTICS_EVENTS } from "@/lib/analytics";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import {
  getCustomSponsorshipPackage,
  isPackageSelectable,
  inquiryHrefForPackage,
  sponsorshipFaqs,
  sponsorshipOpportunities,
  sponsorshipPaymentMethods,
} from "@/lib/sponsorships";
import {
  buildFaqPageJsonLd,
  buildBreadcrumbJsonLd,
} from "@/lib/structured-data";
import "./partners.css";
export const dynamic = "force-dynamic";
export const metadata = createPageMetadata({
  title: "Sponsor Midwest Pixel Fest 2027 | Emporia, Kansas",
  description:
    "Compare sponsorships from $250, explore custom partnerships and reach gaming, cosplay and trading card fans at Webb Hall in Emporia, October 16–17, 2027.",
  path: "/sponsors",
});
const ideas: Record<string, string> = {
  general: "Help bring the full weekend to Emporia.",
  gaming: "Back a tournament or a free-play station.",
  cosplay: "Support a costume contest prize.",
  tcg: "Offer prizes for a trading card event.",
  tabletop: "Support a learn-to-play table.",
  kids: "Propose a family activity or prize.",
  guests: "Discuss guest travel or hospitality.",
};
export default function SponsorsPage() {
  const custom = getCustomSponsorshipPackage();
  return (
    <div className="partners">
      <TrackPageEvent name={ANALYTICS_EVENTS.sponsor_page_view} />
      <JsonLd data={buildFaqPageJsonLd(sponsorshipFaqs)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Sponsors", path: "/sponsors" },
        ])}
      />
      <section className="partner-hero">
        <Image
          fill
          priority
          sizes="100vw"
          src="/images/hero/prairie.webp"
          alt=""
        />
        <Container className="relative">
          <p className="partner-label">{site.dateLabel} · Emporia, KS</p>
          <h1>
            Sponsor <span>Midwest Pixel Fest</span>
          </h1>
          <p>
            Put your business in front of gamers, collectors and cosplay fans at
            our inaugural weekend in{" "}
            <Link href="/travel">Webb Hall, Emporia State University</Link>.
          </p>
          <div className="partner-actions">
            <Link className="fest-ticket" href="#packages">
              See levels from $250
            </Link>
            <Link href="/sponsors/inquiry">Talk to our team →</Link>
            <a className="partner-pdf" href="/sponsors/prospectus.pdf" download>Download prospectus (PDF) ↓</a>
          </div>
        </Container>
      </section>
      <Container>
        <LevelExplorer />
        <section className="partner-block" id="custom-sponsorship">
          <p className="partner-label">Custom partnerships</p>
          <h2>Sponsor a moment fans will remember</h2>
          <div id="local-fit" className="partner-paths">
            <article>
              <h3>Local businesses</h3>
              <p>
                A restaurant could offer a prize for a family activity. A hotel
                could help host visiting creators. Ask us about contributing
                services or supporting a specific part of the weekend.
              </p>
            </article>
            <article>
              <h3>Regional &amp; national brands</h3>
              <p>
                Propose a playable demo, a branded tournament or a giveaway.
                Tell us who you want to reach and how you’ll measure success,
                such as demo participation or offer redemptions.
              </p>
            </article>
          </div>
          <p>
            Choose a starting point for your inquiry. We’ll review the idea,
            cost and availability with you before confirming anything.
          </p>
          {custom && isPackageSelectable(custom) ? (
            <div className="idea-grid" id="opportunities">
              {sponsorshipOpportunities.map((o) => (
                <Link
                  key={o.id}
                  href={inquiryHrefForPackage(custom) + "&area=" + o.id}
                >
                  <b>
                    {o.name} <span aria-hidden="true">→</span>
                  </b>
                  <p>{ideas[o.id] ?? o.description}</p>
                </Link>
              ))}
              <EventCta
                label="Pitch your own idea"
                href={inquiryHrefForPackage(custom)}
                className="fest-ticket"
                eventName={ANALYTICS_EVENTS.sponsor_custom_partnership_click}
              />
            </div>
          ) : (
            <Link href="/sponsors/inquiry">Ask about availability</Link>
          )}
        </section>
        <section className="partner-block" id="how-it-works">
          <h2>How it works</h2>
          <p>
            Send an inquiry with your goals and preferred level. We’ll review
            availability and follow up to discuss the details. An inquiry
            carries no financial commitment and reserves no benefits.
          </p>
          <p id="payment">
            After written approval, we’ll send payment instructions and request
            your logo. Recognition begins once the partnership is finalized,
            payment arrives and we have the required materials.
          </p>
          <details>
            <summary>Payment options for approved sponsors</summary>
            <ul>
              {sponsorshipPaymentMethods.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <p>Keep card and bank details out of the inquiry form.</p>
          </details>
        </section>
        <SponsorDirectory />
        <section className="partner-block" id="sponsor-faq">
          <h2>Sponsorship FAQ</h2>
          {sponsorshipFaqs.map((q) => (
            <details key={q.question}>
              <summary>{q.question}</summary>
              <p>{q.answer}</p>
            </details>
          ))}
        </section>
        <div className="partner-actions partner-end">
          <Link className="fest-ticket" href="/sponsors/inquiry">
            Start a conversation
          </Link>
          <Link href="/about">About the festival</Link>
          <Link href="/press">Press</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </Container>
    </div>
  );
}
