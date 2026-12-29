import type { Metadata } from "next";
import { TicketCta } from "@/components/cta/TicketCta";
import { EmailSignup } from "@/components/home/EmailSignup";
import { EventInfoPanel } from "@/components/retro/EventInfoPanel";
import { PassCard } from "@/components/retro/PassCard";
import { InnerPage } from "@/components/pages/InnerPage";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { createPageMetadata } from "@/lib/seo";
import { site, ticketProducts } from "@/lib/site";
import { isTicketSalesOpen } from "@/lib/tickets";

const salesOpen = isTicketSalesOpen();

export const metadata: Metadata = createPageMetadata({
  title: "Tickets | Midwest Pixel Fest 2027",
  description: "Midwest Pixel Fest at Webb Hall in Emporia, October 16–17, 2027. Weekend $30, Saturday $20, Sunday $15 plus fees. Kids 12 and under free with a paid adult.",
  path: "/tickets",
});

export default function TicketsPage() {
  return (
    <InnerPage
      path="/tickets"
      breadcrumbLabel="Tickets"
      eyebrow="Admission"
      title="Midwest Pixel Fest Tickets"
      intro={`${site.dateLongLabel}. ${site.venueLabel}.`}
      after={<EmailSignup />}
    >
      <EventInfoPanel className="mb-8" compact />

      <div className="mb-6 border border-cyan/50 bg-panel-2 p-5 sm:p-6">
        <p className="font-pixel text-[11px] uppercase tracking-[0.14em] text-gold">
          Before you buy
        </p>
        <p className="mt-3 text-sm leading-relaxed text-paper sm:text-base">
          Weekend admission covers both days and saves $5 on base prices. For each child 12 or younger attending with a paid adult, add a free kids ticket on Ticketleap. Tournament registration is separate. Autographs and photos may cost extra.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Ticketleap currently lists $31.60 for the weekend, $21.40 for Saturday and $16.30 for Sunday with service fees, plus a 3% online transaction fee on paid orders. Check the final total and terms before paying.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          For changes, cancellations, transfers or refund questions, use Contact Event Organizer on Ticketleap or email{" "}
          <a className="break-all text-cyan underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
          We’ll post any date or venue changes in News and notify ticket holders using their order contact details.
        </p>
      </div>

      <div className="border border-gold/40 bg-panel p-6 sm:p-8">
        <Badge tone="gold">
          {salesOpen ? "On sale" : "Ticket sales on hold"}
        </Badge>
        <h2 className="mt-5 font-display text-3xl uppercase tracking-wide sm:text-4xl">
          {salesOpen ? "Get tickets" : "Admission prices are posted"}
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          {salesOpen
            ? "Choose your passes and quantities on Ticketleap. Checkout opens in a new tab."
            : "Online sales are temporarily on hold. Join the update list for news."}
        </p>
        <div className="mt-8">
          {salesOpen ? (
            <TicketCta intent="purchase" size="lg" source="tickets_page" />
          ) : (
            <Button href="#updates" size="lg">
              Join the List
            </Button>
          )}
        </div>
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {ticketProducts.map((item) => (
          <li key={item.id} className="flex min-w-0 flex-col gap-3">
            <PassCard
              name={item.name}
              priceLabel={item.priceLabel}
              description={item.description}
              featured={item.id === "weekend"}
            />
            {salesOpen && (
              <TicketCta intent="purchase" source="tickets_page" ticketType={item.id}
                variant={item.id === "weekend" ? "primary" : "secondary"} />
            )}
          </li>
        ))}
      </ul>

      <p className="mt-8 max-w-2xl text-sm text-muted">
        All pass prices above are before fees. Ticketleap shows the final order total.
      </p>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Ticket availability and event capacity are subject to venue limits.
      </p>

      <RelatedLinks
        heading="Keep planning"
        links={[
          { href: "/first-timers-guide", label: "First-Timer's Guide" },
          { href: "/faq", label: "FAQ" },
          { href: "/travel", label: "Travel" },
          { href: "/gaming", label: "Gaming" },
          { href: "/cosplay", label: "Cosplay" },
          { href: "/news", label: "Latest News" },
          { href: "/contact", label: "Contact" },
        ]}
      />
    </InnerPage>
  );
}
