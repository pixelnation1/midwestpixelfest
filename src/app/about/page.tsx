import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { TripHeader } from "@/components/visit/TripHeader";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About Midwest Pixel Fest | Emporia, Kansas Convention",
  description:
    "Meet organizer Nate Jobe and the team bringing gaming, cards, cosplay and independent comics to Webb Hall in Emporia, Kansas.",
  path: "/about",
});
export default function About() {
  return (
    <>
      <TripHeader page="about" />
      <Container className="trip-body">
        <section className="trip-arrive">
          <div>
            <p className="trip-label">Our first year · October 16–17, 2027</p>
            <h2>Why Emporia?</h2>
            <p>
              We want a kid bringing their first deck and a collector hunting
              for one last card to feel equally at home. Here in Emporia,
              friends driving from Wichita, Topeka and Kansas City can meet in
              the middle.
            </p>
            <p>
              Our first convention brings the game table, the comic shop and the
              cosplay meetup under one roof at Webb Hall, on the second floor of
              Emporia State University’s Memorial Union.
            </p>
            <div className="trip-actions">
              <Link href="/first-timers-guide">First time here?</Link>
              <Link href="/travel">Plan your trip</Link>
            </div>
          </div>
          <Image
            src="/logo.jpg"
            width={240}
            height={240}
            alt="Midwest Pixel Fest"
            className="mx-auto w-48 rounded-full sm:w-60"
          />
        </section>
        <section id="team">
          <p className="trip-label">Meet the team</p>
          <h2>Who’s behind the fest?</h2>
          <div className="trip-grid">
            {[
              [
                "Nate Jobe",
                "Organizer · Emporia, KS",
                "Nate brings his experience running a local game and repair shop and hosting card players to the convention. His goal is to give the people who play, make and collect in Kansas a weekend of their own.",
                "/press/inquiry",
                "Request an interview",
              ],
              [
                "Guests & programming",
                "Festival team",
                "The team reviews guest inquiries and panel ideas. Tell us what you’d like to teach, demonstrate or discuss and who would enjoy it.",
                "/panels/submit",
                "Pitch a panel",
              ],
              [
                "Vendors & partners",
                "Festival team",
                "We work with artists, retailers and sponsors on ways to meet fans in Webb Hall, from a first artist table to a sponsored activity.",
                "/vendors",
                "Explore booth options",
              ],
            ].map(([name, role, bio, href, label]) => (
              <article key={name}>
                <span className="mb-2 text-sm font-bold">{role}</span>
                <h3>{name}</h3>
                <p>{bio}</p>
                <Link href={href}>{label} →</Link>
              </article>
            ))}
          </div>
          <p>
            Midwest Pixel Fest is independently organized. We keep convention
            planning and finances separate from other local businesses. Reach
            the team at{" "}
            <a
              className="text-cyan underline"
              href={"mailto:" + site.contactEmail}
            >
              {site.contactEmail}
            </a>
            .
          </p>
        </section>
        <section className="mt-10 border-t border-line pt-9">
          <p className="trip-label">Community spotlight</p>
          <h2>The people who fill the hall</h2>
          <p>
            Thank you to the artists, game hosts, volunteers and local
            businesses helping build our first weekend. Explore the public
            lineup and meet the people bringing their work to Emporia.
          </p>
          <div className="trip-actions">
            <Link href="/exhibitors">Meet exhibitors</Link>
            <Link href="/guests">Guest lineup</Link>
            <Link href="/sponsors/partners">Our sponsors</Link>
            <Link href="/volunteer">Volunteer</Link>
          </div>
          <div className="trip-actions">
            <Link href="/press#resources">Share the fest</Link>
            <Link href="/news">Latest news</Link>
          </div>
        </section>
      </Container>
    </>
  );
}
