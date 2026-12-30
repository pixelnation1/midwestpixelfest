import type { Metadata } from "next";
import { InnerPage } from "@/components/pages/InnerPage";
import { CtaStrip } from "@/components/ui/CtaStrip";
import { ContentSection } from "@/components/ui/ContentSection";
import { createPageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { SponsorDirectory } from "@/components/sponsors/SponsorDirectory";
import Link from "next/link";
export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Sponsorship Partners | Midwest Pixel Fest 2027",
  description:
    "Explore the official sponsor and exhibitor directories for Midwest Pixel Fest 2027 in Emporia, Kansas.",
  path: "/sponsors/partners",
});

export default function SponsorPartnersPage() {
  return (
    <InnerPage
      path="/sponsors/partners"
      breadcrumbLabel="Partners"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Sponsors", path: "/sponsors" },
        { name: "Partners" },
      ]}
      eyebrow="Directory"
      title="Sponsorship partners"
      intro="Meet the businesses supporting the inaugural Midwest Pixel Fest at Webb Hall in Emporia."
      mood="business"
    >
      <Suspense fallback={<p>Loading sponsor directory…</p>}>
        <SponsorDirectory />
      </Suspense>
      <ContentSection title="Around the convention">
        <p>
          Discover the artists, retailers and creators bringing the show floor
          to life. We recognize exhibitors separately from sponsors.
        </p>
        <div className="flex flex-wrap gap-6 font-bold text-cyan">
          <Link href="/exhibitors">Exhibitor directory →</Link>
          <Link href="/about">Meet the team →</Link>
          <Link href="/press">Promotional materials →</Link>
        </div>
      </ContentSection>
      <CtaStrip
        className="mt-10"
        title="Want to be listed here?"
        actions={[
          { href: "/sponsors", label: "View Sponsorship Opportunities" },
          {
            href: "/sponsors/inquiry",
            label: "Become a Sponsor",
            variant: "secondary",
          },
        ]}
      >
        <p>
          Start with an inquiry. Listing on this page happens after a
          sponsorship is confirmed — not when the form is submitted.
        </p>
      </CtaStrip>
    </InnerPage>
  );
}
