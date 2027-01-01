import { ContentSection } from "@/components/ui/ContentSection";
import Link from "next/link";
import { ProgramPage } from "@/components/program/ProgramPage";
import { createPageMetadata } from "@/lib/seo";
export const metadata = createPageMetadata({
  title: "Cosplay Contest in Emporia, Kansas | Midwest Pixel Fest 2027",
  description:
    "Explore individual, group and youth cosplay entries for October 16–17 in Emporia, Kansas. Review contest guidelines, prop policies and how to apply.",
  path: "/cosplay",
});

export default function CosplayPage() {
  return (
    <ProgramPage
      section="cosplay"
      title="Cosplay"
      accent="& contest"
      photo="cosplay/convention-cosplayers"
      intro="Come in your first handmade costume or bring a group build to the stage. Individual, group and youth contest applications are open for review."
      action={["/cosplay/contest", "Contest guide"]}
    >
      <ContentSection id="contest" title="Cosplay contest">
        <p>
          We&apos;re collecting individual, group and youth cosplay contest
          applications for organizer review. Explore provisional divisions,
          judging considerations, and participation guidelines. The final
          awards, stage schedule, eligibility and venue-specific rules will be
          published once confirmed.
        </p>
        <p className="mt-5">
          <Link
            href="/cosplay/contest"
            className="inline-flex min-h-11 items-center border border-cyan px-5 py-3 font-display text-sm uppercase tracking-widest text-cyan hover:bg-cyan/10"
          >
            Contest details & registration →
          </Link>
        </p>
      </ContentSection>

      <ContentSection id="meetups" title="Meetups">
        <p>
          Meet fellow fans, share your work, and connect over the characters you
          love. Planned meetups will be added here and to the Schedule page as
          groups, locations, and times are confirmed.
        </p>
      </ContentSection>

      <ContentSection title="Photography">
        <p>
          Show off your costume and capture memories with fellow fans. Always
          ask before taking a photo and respect anyone who declines. Details
          about any designated photo areas will be shared as plans are
          finalized. Our{" "}
          <Link
            href="/code-of-conduct"
            className="ml-1 text-cyan underline underline-offset-4"
          >
            Code of Conduct
          </Link>
          explains consent and community expectations for everyone.
        </p>
      </ContentSection>

      <ContentSection id="rules" title="Cosplay safety">
        <p>
          Help make the weekend welcoming for everyone. Full prop and replica
          procedures are still awaiting final review. Read the
          <Link
            href="/weapons-policy"
            className="ml-1 text-cyan underline underline-offset-4"
          >
            preliminary Weapons & Props Policy
          </Link>
          before building your costume. Start with these essentials:
        </p>
      </ContentSection>

      <ul className="mb-10 grid gap-3 md:grid-cols-2">
        {[
          "Props may be inspected at entry or on the floor.",
          "Functional weapons are not allowed.",
          "Respect personal boundaries — costume is not consent.",
          "Ask before photographing someone.",
          "Follow venue rules once they are published.",
        ].map((item) => (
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

      <div className="program-links">
        <Link href="/cosplay/contest/register">Apply to compete →</Link>
        <Link href="/tickets">Compare admission passes →</Link>
        <Link href="/vendors">Sell costumes or props →</Link>
        <Link href="/panels">Pitch a cosplay workshop →</Link>
      </div>
    </ProgramPage>
  );
}
