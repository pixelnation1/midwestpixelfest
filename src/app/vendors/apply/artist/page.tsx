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
import { artistAlleySetup, artistApplicationsOpen, officialArtistApplyPath } from "@/lib/vendors";

export const metadata: Metadata = createPageMetadata({
  title: "Artist Alley Application | Midwest Pixel Fest 2027",
  description:
    "Apply for an Artist Alley table at Midwest Pixel Fest 2027 in Emporia, Kansas. Submitting an application does not guarantee acceptance or reserve a booth.",
  path: officialArtistApplyPath,
  robots: artistApplicationsOpen
    ? { index: true, follow: true }
    : { index: false, follow: false },
});

export default async function ArtistAlleyApplyPage({
  searchParams,
}: {
  searchParams: Promise<{
    space?: string | string[];
    badges?: string;
    tables?: string;
  }>;
}) {
  if (!artistApplicationsOpen) {
    return <VendorApplyClosed variant="artist" />;
  }

  const online = await canReceive("vendor_application");
  const params = await searchParams;
  const initial = preferredSpace("Artist Alley", params.space);
  return (
    <InnerPage
      className="market market-apply"
      path={officialArtistApplyPath}
      breadcrumbLabel="Artist Alley Application"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Vendors", path: "/vendors" },
        { name: "Apply", path: "/vendors/apply" },
        { name: "Artist Alley" },
      ]}
      eyebrow="Artist Alley"
      title="Artist Alley Application"
      intro="October 16–17, 2027 · Webb Hall, Emporia, KS. Applying is free. Your request is subject to review."
      mood="business"
    >
      <TrackPageEvent
        name={ANALYTICS_EVENTS.vendor_application_view}
        payload={{ channel: "artist" }}
      />
      <section className="mb-6 border border-line bg-panel p-5 sm:p-6" aria-labelledby="artist-setup-title">
        <h2 id="artist-setup-title" className="font-display text-xl uppercase">Artist Alley setup</h2>
        <p className="mt-3 text-muted">{artistAlleySetup.summary}</p>
        <p className="mt-3 text-muted">{artistAlleySetup.placementNote}</p>
      </section>
      {online ? (
        <>
          <VendorApplicationIntro />
          <div className="mt-8 min-w-0">
            <VendorApplicationForm
              initialSpace={initial?.id}
              initialBadges={params.badges}
              initialTables={params.tables}
              founding={foundingActive()}
              applicationType="Artist Alley"
            />
          </div>
        </>
      ) : (
        <EmailInquiry
          topic="Artist Alley"
          choice={initial?.name}
          badges={params.badges}
          tables={params.tables}
        />
      )}
    </InnerPage>
  );
}
