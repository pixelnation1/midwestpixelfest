import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";
import { directions, union } from "@/lib/trip";
import "./trip.css";

const guides = {
  about: [
    "About",
    "the fest",
    "Meet the Emporia team bringing players, artists, cosplayers and collectors together for the first Midwest Pixel Fest.",
    "#team",
    "Meet the team",
    "/tickets",
    "Get tickets",
  ],
  press: [
    "Press &",
    "media",
    "Cover the first Midwest Pixel Fest in Emporia. Get official artwork, event facts and a printable flyer, or request an interview.",
    "#resources",
    "Get the press kit",
    "/press/inquiry",
    "Press inquiry",
  ],
  news: [
    "Festival",
    "news",
    "See who’s coming to Webb Hall and share the latest guest, exhibitor and programming announcements with your crew.",
    "#updates",
    "Get lineup alerts",
    "/tickets",
    "Compare tickets",
  ],
  travel: [
    "Plan your",
    "trip",
    "Webb Hall is on the second floor of Emporia State University’s Memorial Union. Head to 1331 Market St., Emporia, KS 66801.",
    directions(),
    "Get directions",
    "/travel#parking",
    "Parking",
  ],
  hotels: [
    "Stay in",
    "Emporia",
    "Coming in Friday? Look at October 15 and 16 for a two-night stay. Confirm check-in and cancellation terms directly with your hotel.",
    "#local-hotels",
    "Compare hotels",
    "#event-rates",
    "Room blocks",
  ],
  info: [
    "Attendee",
    "guide",
    "Start with the essentials for Webb Hall, then plan the rest of your weekend in Emporia.",
    "/travel",
    "Plan your trip",
    "/tickets",
    "Tickets",
  ],
  "first-timers-guide": [
    "Your first",
    "Pixel Fest",
    "From your first ticket to your last game, here’s how to get ready for a weekend at Webb Hall.",
    "#before-you-go",
    "Start the guide",
    "#packing",
    "Packing list",
  ],
  "attendee-services": [
    "Access &",
    "families",
    "Plan for mobility, sensory needs and family breaks at Webb Hall. Ask us about specific arrangements before you travel.",
    "#request",
    "Request help",
    "#families",
    "Families",
  ],
  "floor-map": [
    "Find your",
    "way",
    "Webb Hall is on the second floor of the Memorial Union. Use the ESU building guide for campus landmarks and the festival map for published booths.",
    "#floor",
    "Show floor",
    union,
    "Building guide",
  ],
  "visit-emporia": [
    "Explore",
    "Emporia",
    "Plan a coffee stop before Webb Hall, find dinner downtown or save a family outing for the drive home.",
    "#explore",
    "Find a stop",
    "/travel",
    "Travel guide",
  ],
};
export function TripHeader({ page }: { page: keyof typeof guides }) {
  const [title, accent, copy, first, label, second, alt] = guides[page];
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: title + " " + accent, path: "/" + page },
        ])}
      />
      <header className="trip-header">
        <Image
          fill
          priority
          src="/images/hero/prairie.webp"
          sizes="100vw"
          alt=""
        />
        <Container>
          <p className="trip-label">October 16–17, 2027 · Emporia, KS</p>
          <h1>
            {title} <span>{accent}</span>
          </h1>
          <p className="trip-copy">{copy}</p>
          <div className="trip-actions">
            <Link href={first}>{label}</Link>
            <Link href={second}>{alt}</Link>
          </div>
        </Container>
      </header>
    </>
  );
}
