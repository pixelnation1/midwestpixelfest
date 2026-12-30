import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { TicketCta } from "@/components/cta/TicketCta";
import { site, ticketProducts } from "@/lib/site";
import { isTicketSalesOpen } from "@/lib/tickets";

export function Hero() {
  return (
    <>
      <section className="fest-hero" aria-labelledby="hero-heading">
        <div className="fest-art">
          <Image
            src="/images/hero/prairie.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 760px) 140vw, 100vw"
          />
        </div>
        <Container className="relative">
          <div className="fest-copy">
            <p className="fest-kicker">
              <span aria-hidden="true">✦</span> {site.dateLabel}{" "}
              <span> / </span> {site.location}
            </p>
            <h1 id="hero-heading">
              <span>Midwest</span> <span>Pixel Fest</span>
            </h1>
            <p className="fest-intro">
              Two days of gaming, cosplay, trading cards and collectibles at{" "}
              <Link href="/travel">Webb Hall, Emporia State University</Link>.
            </p>
            <div className="fest-actions">
              <TicketCta source="homepage" size="lg" className="fest-ticket" />
              <Link href="#explore" className="fest-explore">
                Explore the fest <span aria-hidden="true">↓</span>
              </Link>
            </div>
            <Link
              href="/tickets?utm_campaign=family#compare"
              className="mr-5 mt-2 inline-flex min-h-11 items-center font-semibold text-cyan hover:underline"
            >
              Kids 12 &amp; under free with a paid adult · Plan your visit →
            </Link>
            <Link
              href="#alerts"
              className="mt-2 inline-flex min-h-11 items-center font-semibold text-cyan hover:underline"
            >
              Get guest &amp; vendor alerts →
            </Link>
          </div>
        </Container>
      </section>
      <section aria-label="Admission prices" className="fest-prices">
        <Container>
          <div className="fest-passes">
            {ticketProducts.map((p) => (
              <Link key={p.id} href={`/tickets#${p.id}`}>
                <strong>{p.priceLabel}</strong>
                <div>
                  {p.id === "kids"
                    ? p.name
                    : p.name.replace(" General Admission", "")}
                  <small>
                    {p.id === "weekend"
                      ? "Both days · Save $5"
                      : p.id === "kids"
                        ? p.description
                        : p.id === "saturday"
                          ? "October 16"
                          : "October 17"}
                  </small>
                </div>
              </Link>
            ))}
          </div>
          <p>
            {isTicketSalesOpen()
              ? "Ticketleap fees apply to paid passes."
              : "Online sales are on hold."}{" "}
            <Link href="/tickets">Compare passes & plan your group →</Link>
          </p>
        </Container>
      </section>
    </>
  );
}
