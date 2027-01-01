import { canReceive } from "@/lib/persistence/intake";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { MarketOptions } from "@/components/vendors/MarketOptions";
import { CompareSpaces } from "@/components/vendors/CompareSpaces";
import { VendorDirectory } from "@/components/vendors/VendorDirectory";
import { VendorFaq } from "@/components/vendors/VendorFaq";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/structured-data";
import {
  artistAlleySetup,
  foundingVendorDeadlineLabel,
  vendorAddOns,
  vendorPricing,
  vendorFaqs,
  vendorPaymentWindowDays,
  getVendorPrimaryCta,
} from "@/lib/vendors";
import { foundingActive } from "@/lib/marketplace";
import "./market.css";

export const dynamic = "force-dynamic";
export function generateMetadata() {
  const rate = foundingActive() ? "founding" : "regular";
  return createPageMetadata({
    title: "Kansas Vendor Booths & Artist Alley | Midwest Pixel Fest 2027",
    description: `Sell in Emporia, Kansas, October 16–17. Artist Alley from $${vendorPricing.artistAlley[rate]} and vendor booths from $${vendorPricing.standard10x10[rate]} for the weekend. Compare spaces and apply free.`,
    path: "/vendors",
  });
}
export default async function VendorsPage() {
  const online = await canReceive("vendor_application");
  const founding = foundingActive(),
    cta = getVendorPrimaryCta();
  return (
    <div className="market">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Vendors", path: "/vendors" },
        ])}
      />
      <JsonLd data={buildFaqPageJsonLd(vendorFaqs)} />
      <section className="market-hero" id="vendor-status">
        <Image
          fill
          priority
          sizes="100vw"
          src="/images/vendors/collectible-figurines.jpg"
          alt=""
        />
        <Container className="relative">
          <p className="market-label">{site.dateLabel} · Emporia, KS</p>
          <h1>
            Vendor Hall <span>&amp; Artist Alley</span>
          </h1>
          <p>
            Sell games, art and collectibles in Emporia, Kansas, October 16–17, 2027. Meet fans at
            Midwest Pixel Fest in{" "}
            <Link href="/travel">Webb Hall, Emporia State University</Link>.
          </p>
          <div className="market-actions">
            <Link href="#vendor-pricing" className="fest-ticket">
              Compare spaces
            </Link>
            <Link href="#booth-planner">Estimate costs →</Link>
            <Link href="/exhibitors">Browse exhibitors →</Link>
          </div>
        </Container>
      </section>
      <Container>
        <section className="market-section" id="vendor-info">
          <h2>Find your spot</h2>
          <p>
            {cta.mode === "apply"
              ? !online
                ? "Online applications are temporarily unavailable. Choose a space to ask about availability by email."
                : "Applications are open and free. We review each request before sending an offer."
              : "Register your interest for application updates."}
          </p>
          <MarketOptions founding={founding} online={online} />
        </section>
        <section className="market-section" id="vendor-pricing">
          <p className="market-label">Two days · One price</p>
          <h2>Compare spaces</h2>
          {founding && (
            <p>
              Founding rates are planned through{" "}
              <strong>{foundingVendorDeadlineLabel()}</strong>, subject to
              availability. Premium double corners are regular price. Corner and
              end placements depend on the floor plan.
            </p>
          )}
          <section className="mt-6 mb-6 border border-line bg-panel p-5 sm:p-6" id="artist-alley-setup" aria-labelledby="artist-alley-setup-title">
            <h3 id="artist-alley-setup-title">Artist Alley setup</h3>
            <p>{artistAlleySetup.summary}</p>
            <p>{artistAlleySetup.placementNote}</p>
          </section>
          <CompareSpaces founding={founding} online={online} />
          <details id="vendor-addons">
            <summary>Extra badges, tables and electricity</summary>
            {vendorAddOns.map((a) => (
              <p key={a.id}>
                <b>
                  {a.name} ·{" "}
                  {a.price === null ? "Price pending" : "$" + a.price}
                </b>{" "}
                — {a.note}
              </p>
            ))}
          </details>
        </section>
        <section className="market-section" id="how-applications-work">
          <h2>From application to show floor</h2>
          <div className="market-steps">
            <div>
              <h3>01 · Apply free</h3>
              <p>
                Tell us what you sell and how you’ll set up. We review the
                product mix, booth needs and available space. Your preferred
                location may change.
              </p>
            </div>
            <div>
              <h3>02 · Confirm your space</h3>
              <p>
                Approved applicants receive an offer and payment instructions.
                Payment is due within {vendorPaymentWindowDays} calendar days of
                the offer. Your space is confirmed when we receive payment.
              </p>
            </div>
            <div>
              <h3>03 · Get discovered</h3>
              <p>
                Once confirmed, you can approve a public profile for the{" "}
                <Link href="/exhibitors">exhibitor directory</Link>. Help fans
                find your work before they arrive and connect with them in
                person all weekend.
              </p>
            </div>
          </div>
          <p id="vendor-policies">
            <Link href="/vendors/policies">Vendor policies and refunds</Link> ·{" "}
            <Link href="/travel">Directions and parking</Link> ·{" "}
            <Link href="/guests/authors">Invited author program</Link> ·{" "}
            <Link href="/sponsors">Sponsorships</Link>
          </p>
          <p id="vendor-details">
            Load-in, furniture, badge pickup and setup details will follow in
            the vendor packet.
          </p>
        </section>
        <VendorDirectory />
        <VendorFaq />
        <div className="market-actions market-end">
          <Link className="fest-ticket" href={cta.href}>
            {cta.label}
          </Link>
          <Link href="/contact">Ask the vendor team →</Link>
        </div>
      </Container>
    </div>
  );
}
