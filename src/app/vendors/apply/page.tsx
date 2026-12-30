import { canReceive } from "@/lib/persistence/intake";
import type { Metadata } from "next";
import { VendorApplyClosed } from "@/components/vendors/VendorApplyClosed";
import Link from "next/link";
import { MarketOptions } from "@/components/vendors/MarketOptions";
import { foundingActive } from "@/lib/marketplace";
import "../market.css";
import { InnerPage } from "@/components/pages/InnerPage";
export const dynamic = "force-dynamic";
import { createPageMetadata } from "@/lib/seo";
import {
  artistApplicationsOpen,
  cosplayVendorApplicationsOpen,
  vendorApplicationsOpen,
} from "@/lib/vendors";

const applicationsClosed =
  !vendorApplicationsOpen &&
  !artistApplicationsOpen &&
  !cosplayVendorApplicationsOpen;

export const metadata: Metadata = createPageMetadata({
  title: "Vendor & Artist Alley Application | Midwest Pixel Fest 2027",
  description:
    "Official Vendor Hall and Artist Alley applications for Midwest Pixel Fest 2027 in Emporia, Kansas.",
  path: "/vendors/apply",
  robots: applicationsClosed
    ? { index: false, follow: false }
    : { index: true, follow: true },
});

export default async function VendorApplyHubPage() {
  if (applicationsClosed) {
    return <VendorApplyClosed variant="all" />;
  }

  return (
    <InnerPage
      className="market market-apply"
      path="/vendors/apply"
      breadcrumbLabel="Apply"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Vendors", path: "/vendors" },
        { name: "Apply" },
      ]}
      eyebrow="Applications"
      title="Choose your application"
      intro="Choose Vendor Hall, Artist Alley, or Cosplay Creator / Vendor. Submitting an application does not guarantee acceptance, require payment, or reserve a booth. Cosplay vendor applications are not guest applications."
      mood="business"
    >
      <MarketOptions
        online={await canReceive("vendor_application")}
        founding={foundingActive()}
      />
      <p className="mt-6">
        <Link className="text-cyan underline" href="/vendors#vendor-pricing">
          Compare all five spaces and included credentials
        </Link>
      </p>
    </InnerPage>
  );
}
