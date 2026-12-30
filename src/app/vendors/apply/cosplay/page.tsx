import { canReceive } from "@/lib/persistence/intake";
import { EmailInquiry } from "@/components/forms/EmailInquiry";
import { preferredSpace, foundingActive } from "@/lib/marketplace";
import "../../market.css";
import type { Metadata } from "next";
import { VendorApplicationForm } from "@/components/forms/VendorApplicationForm";
import { InnerPage } from "@/components/pages/InnerPage";
import { TrackPageEvent } from "@/components/seo/TrackPageEvent";
import { VendorApplicationIntro } from "@/components/vendors/VendorApplicationIntro";
import { VendorApplyClosed } from "@/components/vendors/VendorApplyClosed";
import { ANALYTICS_EVENTS } from "@/lib/analytics";
import { createPageMetadata } from "@/lib/seo";
import {
  cosplayVendorApplicationsOpen,
  officialCosplayApplyPath,
} from "@/lib/vendors";

export const metadata: Metadata = createPageMetadata({
  title: "Cosplay Creator / Vendor Application | Midwest Pixel Fest 2027",
  description:
    "Apply for vendor or Artist Alley space as a cosplay creator selling merchandise at Midwest Pixel Fest 2027. This is not a guest application.",
  path: officialCosplayApplyPath,
  robots: cosplayVendorApplicationsOpen
    ? { index: true, follow: true }
    : { index: false, follow: false },
});

export default async function CosplayVendorApplyPage({
  searchParams,
}: {
  searchParams: Promise<{
    space?: string | string[];
    badges?: string;
    tables?: string;
  }>;
}) {
  if (!cosplayVendorApplicationsOpen) {
    return <VendorApplyClosed variant="cosplay" />;
  }

  const online = await canReceive("vendor_application");
  const params = await searchParams;
  const initial = preferredSpace("Cosplay Creator / Vendor", params.space);
  return (
    <InnerPage
      className="market market-apply"
      path={officialCosplayApplyPath}
      breadcrumbLabel="Cosplay Creator / Vendor Application"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Vendors", path: "/vendors" },
        { name: "Apply", path: "/vendors/apply" },
        { name: "Cosplay Creator / Vendor" },
      ]}
      eyebrow="Vendor space"
      title="Cosplay Creator / Vendor Application"
      intro="October 16–17, 2027 · Webb Hall, Emporia, KS. Applying is free. Your request is subject to review. This form is for sales space only."
      mood="business"
    >
      <TrackPageEvent
        name={ANALYTICS_EVENTS.vendor_application_view}
        payload={{ channel: "cosplay" }}
      />
      {online ? (
        <>
          <VendorApplicationIntro />
          <div className="mt-8 min-w-0">
            <VendorApplicationForm
              initialSpace={initial?.id}
              initialBadges={params.badges}
              initialTables={params.tables}
              founding={foundingActive()}
              applicationType="Cosplay Creator / Vendor"
            />
          </div>
        </>
      ) : (
        <EmailInquiry
          topic="Cosplay Creator"
          choice={initial?.name}
          badges={params.badges}
          tables={params.tables}
        />
      )}
    </InnerPage>
  );
}
