import Link from "next/link";
import type { Metadata } from "next";
import { ScenePhoto } from "@/components/media/ScenePhoto";
import { InnerPage } from "@/components/pages/InnerPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaStrip } from "@/components/ui/CtaStrip";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { VendorAddOns } from "@/components/vendors/VendorAddOns";
import { VendorCategories } from "@/components/vendors/VendorCategories";
import { VendorDetailsComing } from "@/components/vendors/VendorDetailsComing";
import { VendorDirectory } from "@/components/vendors/VendorDirectory";
import { VendorFaq } from "@/components/vendors/VendorFaq";
import { VendorHallVsAlley } from "@/components/vendors/VendorHallVsAlley";
import { VendorPricing } from "@/components/vendors/VendorPricing";
import { VendorProcess } from "@/components/vendors/VendorProcess";
import { VendorPoliciesSummary } from "@/components/vendors/VendorPolicies";
import { VendorStatusPanel } from "@/components/vendors/VendorStatusPanel";
import { WhyVend } from "@/components/vendors/WhyVend";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { buildFaqPageJsonLd } from "@/lib/structured-data";
import { getVendorPrimaryCta, getVendorRecruitmentCtas, vendorFaqs } from "@/lib/vendors";

export const metadata: Metadata = createPageMetadata({
  title: "Vendors & Artist Alley | Midwest Pixel Fest 2027",
  description:
    "Explore Vendor Hall and Artist Alley pricing for Midwest Pixel Fest 2027, apply for vendor space, and browse our official exhibitor directory.",
  path: "/vendors",
});

export default function VendorsPage() {
  const vendorCta = getVendorPrimaryCta();
  const recruitmentCtas = getVendorRecruitmentCtas();

  return (
    <InnerPage
      path="/vendors"
      breadcrumbLabel="Vendors"
      eyebrow="Sell at the fest"
      title="Vendors & Artist Alley"
      intro="Bring your shop, artwork, collectibles, or cosplay creations to our inaugural marketplace. Explore space options and pricing below, then submit your application. Vendor applications are now open."
      meta={`${site.dateLabel} · ${site.location}`}
      actions={[
        ...recruitmentCtas.map((cta) => ({
          href: cta.href,
          label: cta.label,
        })),
        {
          href: "#vendor-pricing",
          label: "View Pricing & Inclusions",
          variant: "secondary" as const,
        },
      ]}
    >
      <JsonLd data={buildFaqPageJsonLd(vendorFaqs)} />

      <VendorStatusPanel />
      <VendorPricing />
      <VendorAddOns />

      <CtaStrip
        className="mt-6"
        title={
          vendorCta.mode === "apply"
            ? "Ready to apply?"
            : "Get notified when applications open"
        }
        actions={[
          ...recruitmentCtas.map((cta) => ({
            href: cta.href,
            label: cta.label,
          })),
          { href: "/contact", label: "Contact", variant: "secondary" },
        ]}
      >
        <p>
          {vendorCta.mode === "apply"
            ? "Submit the official vendor or Artist Alley application when you are ready."
            : "Registering interest is not an application and does not reserve a booth."}
        </p>
      </CtaStrip>

      <div className="mb-8 border-l-4 border-gold bg-panel p-6 sm:p-8">
        <h2 className="font-display text-2xl uppercase tracking-wide text-paper">Authors: a separate guest opportunity</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">
          Authors who want to sell books as exhibitors can explore Artist Alley.
          But authors invited to lead talks, writing workshops, readings or other
          experiences may be considered through our separate Invited Author Guest Program.
          Invited programming is not a standard paid booth application; table space,
          book sales and other arrangements are agreed on individually.
        </p>
        <Link href="/guests/authors" className="mt-5 inline-flex min-h-11 items-center border border-cyan px-5 py-3 font-display text-sm uppercase tracking-widest text-cyan hover:bg-cyan/10">
          Learn about invited author guests →
        </Link>
      </div>

      <VendorHallVsAlley />
      <VendorProcess />
      <VendorPoliciesSummary />
      <VendorDetailsComing />
      <ScenePhoto
        src="/images/vendors/collectible-figurines.jpg"
        alt="Collectible figurines and pins arranged on a crowded vendor table"
        caption="Collectibles"
        objectPosition="center 40%"
        overlay="dark"
        sizes="(min-width: 1024px) 960px, 100vw"
        className="mb-3 aspect-[16/10] w-full min-w-0 sm:aspect-[21/9] pixel-frame"
      />
      <p className="mb-8 max-w-2xl text-sm text-muted">
        A glimpse of convention marketplace culture. Our inaugural vendor
        lineup will be announced as participants are confirmed.
      </p>

      <VendorCategories />
      <WhyVend />
      <VendorDirectory />
      <VendorFaq />

      <CtaStrip
        className="mt-10"
        title={
          vendorCta.mode === "apply"
            ? "Apply for Vendor Hall or Artist Alley"
            : "Register vendor interest"
        }
        actions={[
          ...recruitmentCtas.map((cta) => ({
            href: cta.href,
            label: cta.label,
          })),
          { href: "/contact", label: "Contact", variant: "secondary" },
        ]}
      >
        <p>
          {vendorCta.mode === "apply"
            ? "Official applications are open. Acceptance is still subject to review and available space."
            : "Be first in line when official applications launch. We'll use the contact details you share to send application updates."}
        </p>
      </CtaStrip>

      <RelatedLinks
        links={[
          { href: "/exhibitors", label: "Exhibitor & Artist Directory" },
          { href: "/guests/authors", label: "Invited Author Guest Program" },
          { href: "/vendors/policies", label: "Vendor Policies" },
          { href: "/sponsors", label: "Sponsors" },
          { href: "/travel", label: "Travel" },
          { href: "/faq", label: "FAQ" },
          { href: "/news", label: "News" },
          { href: "/about", label: "About" },
        ]}
      />
    </InnerPage>
  );
}
