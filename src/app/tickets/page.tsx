import type { Metadata } from "next";
import { EmailSignup } from "@/components/home/EmailSignup";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";
import { PassPlanner } from "./PassPlanner";
import "./admission.css";

export const metadata: Metadata = createPageMetadata({
  title: "Midwest Pixel Fest 2027 Tickets | Emporia, Kansas",
  description:
    "Plan October 16–17 in Emporia, Kansas. Weekend passes are $30, Saturday $20 and Sunday $15, plus fees. Kids 12 and under get in free with a paid adult.",
  path: "/tickets",
});

export default function TicketsPage() {
  return (
    <div className="admission">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tickets", path: "/tickets" },
        ])}
      />
      <div className="pass-banner">
        <Image
          src="/images/hero/prairie.webp"
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <Container className="relative">
          <p>Midwest Pixel Fest • {site.dateLabel}</p>
          <h1>
            Tickets <span>&amp; passes</span>
          </h1>
          <Link href="/travel">
            Webb Hall, Emporia State University · Emporia, KS
          </Link>
        </Container>
      </div>
      <Container>
        <PassPlanner />
        <section className="pass-faq">
          <h2>Before you buy</h2>
          <details open>
            <summary>How do I buy the passes I picked?</summary>
            <p>
              Review your estimate, then choose “Buy on Ticketleap.” Select the
              same ticket types and quantities there. Saving or sharing an
              estimate doesn’t reserve admission. Ticketleap shows availability
              and the final total before payment.
            </p>
          </details>
          <details>
            <summary>Which pass should I buy to meet a guest?</summary>
            <p>
              Check the <Link href="/guests">guest lineup</Link> and{" "}
              <Link href="/schedule">published times</Link> before choosing a
              day. A weekend pass covers both days. Signing and photo sessions
              may have separate fees or limits.
            </p>
          </details>
          <details>
            <summary>What if my group attends on different days?</summary>
            <p>
              Use the individual pass controls to mix weekend and single-day
              tickets. Only switch two day passes to a weekend pass when the
              same person is coming both days.
            </p>
          </details>
          <details>
            <summary>What does admission cover?</summary>
            <p>
              General admission gets you into Webb Hall on the day or days you
              choose. Explore the <Link href="/exhibitors">vendor floor</Link>,{" "}
              <Link href="/gaming">gaming areas</Link> and{" "}
              <Link href="/cosplay">cosplay events</Link>.{" "}
              <Link href="/tournaments">Tournament registration</Link> is
              separate. Guest autographs and photos may cost extra.
            </p>
          </details>
          <details>
            <summary>Do kids need tickets?</summary>
            <p>
              Yes. Kids 12 and under attend free with a paid adult. Add one
              “Kids 12 &amp; Under” ticket per child on Ticketleap.
            </p>
          </details>
          <details>
            <summary>Can I transfer or refund a ticket?</summary>
            <p>
              Review the terms on Ticketleap before paying. For changes,
              cancellations, refunds or transfers, use “Contact Event Organizer”
              on Ticketleap or email{" "}
              <a href={"mailto:" + site.contactEmail}>{site.contactEmail}</a>.
              We’ll share any date or venue changes in{" "}
              <Link href="/news">News</Link> and notify ticket holders using
              their order contact details.
            </p>
          </details>
          <details>
            <summary>Where do I go?</summary>
            <p>
              Webb Hall is in the Memorial Union at Emporia State University,
              1331 Market St., Emporia, KS. See{" "}
              <Link href="/travel">directions and parking</Link> or the{" "}
              <Link href="/first-timers-guide">first-timer’s guide</Link>.
            </p>
          </details>
        </section>
      </Container>
      <EmailSignup />
    </div>
  );
}
