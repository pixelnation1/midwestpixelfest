import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { TripHeader } from "@/components/visit/TripHeader";
import { RoutePicker } from "@/components/visit/RoutePicker";
import { EmailSignup } from "@/components/home/EmailSignup";
import { createPageMetadata } from "@/lib/seo";
import { address, campus, parking, union } from "@/lib/trip";
export const metadata = createPageMetadata({
  title: "Travel & Parking | Midwest Pixel Fest 2027",
  description:
    "Get directions to Webb Hall, ESU Memorial Union in Emporia, Kansas. Plan parking, lodging, access, dining and your first visit for October 16–17.",
  path: "/travel",
});
export default function TravelPage() {
  return (
    <>
      <TripHeader page="travel" />
      <Container className="trip-body">
        <section id="getting-to-emporia" className="trip-arrive">
          <div>
            <p className="trip-label">Your destination</p>
            <h2>Memorial Union</h2>
            <p>{address}</p>
            <p>
              Look for Webb Hall on level two. ESU’s guide marks the hall as 2
              and Webb Lobby as 19. Festival check-in doors will be posted here
              once confirmed.
            </p>
            <a href={union}>ESU second-floor guide →</a>
          </div>
          <RoutePicker />
        </section>
        <section id="parking" className="trip-arrive">
          <div>
            <p className="trip-label">Before you park</p>
            <h2>Campus parking</h2>
            <p>
              ESU offers free visitor parking in open spaces, shown in gray on
              its parking map. Check posted signs for reserved, timed, loading
              and 24-hour restrictions. Accessible spaces require the
              appropriate permit.
            </p>
            <p>
              Festival parking lots, drop-off points and accessible entry routes
              are pending. No shuttle has been announced.
            </p>
          </div>
          <div className="trip-tools">
            <a href={campus}>Campus & parking maps →</a>
            <a href={parking}>ESU visitor parking rules →</a>
            <a href="tel:+16203416043">ESU parking · 620-341-6043</a>
            <Link href="/attendee-services#request">Ask about access →</Link>
          </div>
        </section>
        <p className="trip-label">Make a weekend of it</p>
        <h2>Plan your stops</h2>
        <div className="trip-grid">
          {[
            [
              "hotels",
              "Where to stay",
              "Compare three Emporia hotels and call the front desk.",
              "/hotels",
            ],
            [
              "things-to-do",
              "Food & attractions",
              "Save coffee shops, restaurants and family outings.",
              "/visit-emporia#explore",
            ],
            [
              "first-visit",
              "First convention",
              "Get your tickets ready and work through a packing list.",
              "/first-timers-guide",
            ],
            [
              "family",
              "Bringing kids",
              "Check child tickets, breaks and family facilities.",
              "/attendee-services#families",
            ],
            [
              "map",
              "Show floor",
              "Find the building guide and check for published booths.",
              "/floor-map",
            ],
            [
              "weekend",
              "Weekend planner",
              "Save the games, panels and activities you want to try.",
              "/schedule",
            ],
          ].map(([id, title, note, href]) => (
            <Link id={id} key={id} href={href}>
              <h3>
                {title} <span>→</span>
              </h3>
              <p>{note}</p>
            </Link>
          ))}
        </div>
        <div className="trip-actions">
          <Link href="/tickets">Compare tickets</Link>
          <Link href="/info">Attendee guide</Link>
        </div>
      </Container>
      <EmailSignup
        title="Get festival updates"
        description="Join the festival list for weekend announcements and visitor information."
      />
    </>
  );
}
