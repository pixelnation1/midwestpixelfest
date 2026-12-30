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
import { officialVendorApplyPath, vendorApplicationsOpen } from "@/lib/vendors";

export const metadata: Metadata = createPageMetadata({
  title: "Vendor Hall Application | Midwest Pixel Fest 2027",
  description:
    "Apply for a Vendor Hall booth at Midwest Pixel Fest 2027 in Emporia, Kansas. Submitting an application does not guarantee acceptance or reserve a booth.",
  path: officialVendorApplyPath,
  robots: vendorApplicationsOpen
    ? { index: true, follow: true }
    : { index: false, follow: false },
});

export default async function VendorHallApplyPage({
  searchParams,
}: {
  searchParams: Promise<{
    space?: string | string[];
    badges?: string;
    tables?: string;
  }>;
}) {
  if (!vendorApplicationsOpen) {
    return <VendorApplyClosed variant="vendor" />;
  }

  const online = await canReceive("vendor_application");
  const params = await searchParams;
  const initial = preferredSpace("Vendor Hall", params.space);
  return (
    <InnerPage
      className="market market-apply"
      path={officialVendorApplyPath}
      breadcrumbLabel="Vendor Hall Application"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Vendors", path: "/vendors" },
        { name: "Apply", path: "/vendors/apply" },
        { name: "Vendor Hall" },
      ]}
      eyebrow="Vendor Hall"
      title="Vendor Hall Application"
      intro="October 16–17, 2027 · Webb Hall, Emporia, KS. Applying is free. Your request is subject to review."
      mood="business"
    >
      <TrackPageEvent
        name={ANALYTICS_EVENTS.vendor_application_view}
        payload={{ channel: "vendor" }}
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
              applicationType="Vendor Hall"
            />
          </div>
        </>
      ) : (
        <EmailInquiry
          topic="Vendor Hall"
          choice={initial?.name}
          badges={params.badges}
          tables={params.tables}
        />
      )}
    </InnerPage>
  );
}
