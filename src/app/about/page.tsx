import type { Metadata } from "next";
import { ContentSection } from "@/components/ui/ContentSection";
import { CtaStrip } from "@/components/ui/CtaStrip";
import { InnerPage } from "@/components/pages/InnerPage";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "About Midwest Pixel Fest | Emporia, Kansas Convention",
  description:
    "About Midwest Pixel Fest, a gaming, cosplay, collectibles, and pop-culture convention in Emporia, Kansas on October 16–17, 2027. Organized by Midwest Pixel Fest.",
  path: "/about",
});

const audiences = [
  "Families looking for an all-ages weekend",
  "Gamers — casual, competitive, retro, and tabletop",
  "Collectors and trading-card players",
  "Cosplayers at every skill level",
  "Artists, makers, and independent creators",
  "First-time convention-goers",
];

export default function AboutPage() {
  return (
    <InnerPage
      path="/about"
      breadcrumbLabel="About"
      eyebrow="The fest"
      title="About Midwest Pixel Fest"
      intro={`${site.name} is a gaming, cosplay, collectibles, and pop-culture convention coming to ${site.location} on ${site.dateLabel}. Webb Hall at Emporia State University is our confirmed venue.`}
    >
      <ContentSection title="What is Midwest Pixel Fest?">
        <p>
          Midwest Pixel Fest is a weekend built around video games, retro play,
          tabletop, trading cards, cosplay, vendors, artist alley, creators,
          special guests, panels, and the people who keep a convention floor
          loud. It is being created in Emporia, Kansas — not imported as a
          scaled-down copy of a coastal mega-con.
        </p>
        <p>
          The official home for tickets, guests, applications, and travel is
          this website. Join us at Webb Hall inside the ESU Memorial Union, 1331 Market St., Emporia, KS 66801.
        </p>
      </ContentSection>

      <ContentSection title="Why Emporia?">
        <p>
          Emporia sits in central Kansas on the I-35 corridor. That makes it a
          practical meeting point for people traveling from Kansas City,
          Wichita, Topeka, Manhattan, Lawrence, and surrounding Midwest
          communities.
        </p>
        <p>
          Visit the Travel page for directions to Memorial Union and event parking updates.
        </p>
      </ContentSection>

      <ContentSection title="What to expect">
        <p>
          Planned programming includes video games and retro setups, console
          play and tournaments, tabletop, trading card games, cosplay, a vendor
          hall, artist alley, creators, special guests, panels, and community
          events. Specific titles, names, and time slots will be posted as they
          are confirmed — not before.
        </p>
      </ContentSection>

      <div className="py-8">
        <h2 className="font-display text-3xl uppercase tracking-wide sm:text-4xl">
          Who is it for?
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {audiences.map((item) => (
            <li
              key={item}
              className="flex gap-3 border border-line bg-panel px-4 py-3 text-muted"
            >
              <span className="text-magenta" aria-hidden="true">
                ▸
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <ContentSection title="Who organizes Midwest Pixel Fest?">
        <p>
          Nate Jobe and the Midwest Pixel Fest team are building an independent regional convention for
          gaming, independent comics, cosplay, artists, and collectibles — with
          Emporia as the home base. Our event planning and finances are separate
          from other local businesses.
        </p>
        <p>
          Contact the organizers at{" "}
          <a className="break-all text-cyan underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> about the convention, partnerships or booking inquiries.
        </p>
      </ContentSection>

      <ContentSection title="A preview of what's coming">
        <p>
          The images throughout our website capture the spirit of gaming,
          cosplay, creativity, and community we&apos;re bringing together for
          Midwest Pixel Fest 2027. They offer a look at the atmosphere we&apos;re
          building toward for our inaugural event.
        </p>
        <p>
          As plans come together, we&apos;ll share official announcements,
          behind-the-scenes updates, and previews of what&apos;s ahead.
        </p>
      </ContentSection>

      <CtaStrip
        title="Keep planning"
        actions={[
          { href: "/gaming", label: "Gaming" },
          { href: "/cosplay", label: "Cosplay", variant: "secondary" },
          { href: "/travel", label: "Travel", variant: "secondary" },
        ]}
      />

      <RelatedLinks
        links={[
          { href: "/gaming", label: "Gaming" },
          { href: "/cosplay", label: "Cosplay" },
          { href: "/vendors", label: "Vendors" },
          { href: "/sponsors", label: "Sponsors" },
          { href: "/travel", label: "Travel" },
          { href: "/faq", label: "FAQ" },
          { href: "/news", label: "News" },
        ]}
      />
    </InnerPage>
  );
}
