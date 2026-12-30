import { canReceive } from "@/lib/persistence/intake";
import { EmailInquiry } from "@/components/forms/EmailInquiry";
import type { Metadata } from "next";
import { SponsorInquiryForm } from "@/components/forms/SponsorInquiryForm";
import { InnerPage } from "@/components/pages/InnerPage";
import { TrackPageEvent } from "@/components/seo/TrackPageEvent";
import { inquiryArea } from "@/lib/sponsor-path";
import "../partners.css";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { ANALYTICS_EVENTS } from "@/lib/analytics";
import { createPageMetadata } from "@/lib/seo";

import { levelFromQuery } from "@/lib/sponsorships";

export const metadata: Metadata = createPageMetadata({
  title: "Become a Midwest Pixel Fest Sponsor | Partnership Inquiry",
  description:
    "Inquire about sponsoring Midwest Pixel Fest 2027 in Emporia, Kansas. Listed levels start at $250. Submitting this form does not create a sponsorship agreement, reserve a level, or collect payment.",
  path: "/sponsors/inquiry",
});

type SponsorInquiryPageProps = {
  searchParams: Promise<{ level?: string; interest?: string; area?: string }>;
};

export default async function SponsorInquiryPage({
  searchParams,
}: SponsorInquiryPageProps) {
  const params = await searchParams;
  const level = levelFromQuery(params.level) ?? levelFromQuery(params.interest);

  return (
    <InnerPage
      className="partners partner-form"
      path="/sponsors/inquiry"
      breadcrumbLabel="Become a Sponsor"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Sponsors", path: "/sponsors" },
        { name: "Become a Sponsor" },
      ]}
      eyebrow="Partnership inquiry"
      title="Sponsorship inquiry"
      intro="Tell us who you want to reach at Midwest Pixel Fest. We’ll follow up by email to discuss fit and availability. No payment or commitment is required."
      mood="business"
    >
      <TrackPageEvent name={ANALYTICS_EVENTS.sponsor_inquiry_view} />
      {(await canReceive("sponsor_inquiry")) ? (
        <SponsorInquiryForm
          defaultLevel={level}
          defaultArea={inquiryArea(params.area)}
        />
      ) : (
        <EmailInquiry
          topic="Sponsorship"
          choice={level}
          area={inquiryArea(params.area)}
        />
      )}
      <RelatedLinks
        links={[
          { href: "/sponsors", label: "Sponsorship Opportunities" },
          { href: "/about", label: "About" },
          { href: "/vendors", label: "Vendors" },
          { href: "/contact", label: "Contact" },
        ]}
      />
    </InnerPage>
  );
}
