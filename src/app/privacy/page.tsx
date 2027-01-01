import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage } from "@/components/pages/InnerPage";
import { ContentSection } from "@/components/ui/ContentSection";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy | Midwest Pixel Fest",
  description:
    "How Midwest Pixel Fest handles information you voluntarily submit for event updates, inquiries, and application communication.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <InnerPage
      path="/privacy"
      breadcrumbLabel="Privacy"
      eyebrow="Policies"
      title="Privacy"
      intro="This page explains, in general terms, how Midwest Pixel Fest uses information you choose to send us. It is not a claim of a specific privacy certification."
    >
      <ContentSection title="Information you submit">
        <p>
          Forms on this website collect information you enter voluntarily —
          typically a name, email address, and details about an inquiry,
          newsletter signup, or interest in vendors, sponsorship, volunteering,
          press, or guest appearances. The festival team receives form submissions by email. Please leave out payment details and private documents.
        </p>
      </ContentSection>

      <ContentSection title="Festival links and saved plans">
        <p>
          We count visits to the ticket page, pass selections, clicks to
          Ticketleap, link shares, newsletter activity and successful vendor
          and sponsor form responses. We keep broad labels such as Google,
          Bing, paid traffic or email and campaign labels such as family
          in your browser tab for the session. A shared exhibitor link can also
          associate the public exhibitor ID with visits and ticket clicks during that session. These counts exclude form
          answers, search terms and full referral URLs. Ticketleap handles
          checkout. A checkout click does not confirm a sale.
        </p>
        <p>
          Your saved activities, local stops and packing list stay in your
          browser. You can remove your picks or clear site data to reset them.
        </p>
      </ContentSection>
      <ContentSection title="How we may use it">
        <p>Depending on the form, we may use submitted information to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Send event updates you asked for</li>
          <li>Respond to inquiries</li>
          <li>Communicate about applications when those processes open</li>
          <li>Plan operations for Midwest Pixel Fest in {site.location}</li>
        </ul>
      </ContentSection>

      <ContentSection title="Service providers">
        <p>
          We may use service providers to host this website, deliver email, or
          store form submissions. Those providers only receive what they need to
          perform that work.
        </p>
      </ContentSection>

      <ContentSection title="We do not sell personal information">
        <p>
          Midwest Pixel Fest does not sell the personal information you submit
          through these forms.
        </p>
      </ContentSection>

      <ContentSection title="Privacy questions">
        <p>
          For privacy questions, use the{" "}
          <Link href="/contact" className="text-cyan">
            Contact
          </Link>{" "}
          page
          {site.contactEmail ? (
            <>
              {" "}
              or email{" "}
              <a href={`mailto:${site.contactEmail}`} className="text-cyan">
                {site.contactEmail}
              </a>
            </>
          ) : null}
          .
        </p>
      </ContentSection>

      <RelatedLinks
        links={[
          { href: "/contact", label: "Contact" },
          { href: "/faq", label: "FAQ" },
          { href: "/about", label: "About" },
        ]}
      />
    </InnerPage>
  );
}
