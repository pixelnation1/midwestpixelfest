import Link from "next/link";
import { GuestInquiryForm } from "@/components/forms/GuestInquiryForm";
import { InnerPage } from "@/components/pages/InnerPage";
import { createPageMetadata } from "@/lib/seo";
import { guestTrack } from "@/lib/guest-path";
import "../guests.css";
export const metadata = createPageMetadata({
  title: "Guest & Agency Inquiries | Midwest Pixel Fest 2027",
  description:
    "Actors, voice talent, creators, authors and booking agents can propose an appearance at Midwest Pixel Fest in Emporia, Kansas.",
  path: "/guests/inquiry",
});
export default async function GuestInquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string | string[] }>;
}) {
  const track = guestTrack((await searchParams).track);
  return (
    <InnerPage
      className="guest-page guest-inner guest-form"
      path="/guests/inquiry"
      mood="business"
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Guests", path: "/guests" },
        { name: "Inquiry" },
      ]}
      eyebrow="October 16–17, 2027 · Emporia, KS"
      title="Guest & agency inquiries"
      intro="Tell us about a proposed appearance at Webb Hall. We’ll review the proposal and contact you by email if we’d like to discuss details. Submitting this form doesn’t confirm a booking or financial terms."
    >
      <GuestInquiryForm key={track} track={track} />
      <p className="guest-foot">
        Planning something else?{" "}
        <Link href="/guests/authors">Invited authors</Link> ·{" "}
        <Link href="/panels/submit">Submit a panel</Link> ·{" "}
        <Link href="/vendors">Apply for a table</Link> ·{" "}
        <Link href="/press/inquiry">Press inquiries</Link>
      </p>
    </InnerPage>
  );
}
