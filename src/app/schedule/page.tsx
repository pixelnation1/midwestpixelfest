import { EmailSignup } from "@/components/home/EmailSignup";
import { ProgramPage } from "@/components/program/ProgramPage";
import { Planner } from "@/components/program/Planner";
import { createPageMetadata } from "@/lib/seo";
import { event } from "@/lib/site";
import { weekendEvents } from "@/lib/weekend-events";
import Link from "next/link";
export const dynamic = "force-dynamic";
export const metadata = createPageMetadata({
  title: "Schedule & Weekend Planner | Midwest Pixel Fest 2027",
  description:
    "Build your Midwest Pixel Fest weekend in Emporia, Kansas. Save activities and browse scheduled tournaments and guest appearances for October 16–17.",
  path: "/schedule",
});
export default async function SchedulePage() {
  const events = await weekendEvents();
  return (
    <ProgramPage
      section="schedule"
      title="Plan your"
      accent="weekend"
      photo="hero/retro-arcade-cabinets"
      intro="Save the activities you want to try. Check Saturday and Sunday for published times as the schedule takes shape."
      action={["#planner", "Explore activities"]}
      after={
        <EmailSignup
          eyebrow="Festival updates"
          title="Get schedule announcements"
          description="Join the festival email list for programming, guest and tournament news."
        />
      }
    >
      <div className="plan-hours">
        <strong>Planned hours</strong>
        <p>
          Doors open {event.doorsLabel}. The festival wraps up{" "}
          {event.closeLabel}. All times Central. Final daily hours are pending.
        </p>
        <Link href="#updates">Get updates ↓</Link>
      </div>
      <Planner events={events} />
      <div className="program-links">
        <Link href="/tournaments#competition">Competition preview &amp; scores →</Link>
        <Link href="/floor-map">Floor map & day guide →</Link>
        <Link href="/tickets">Compare day and weekend passes →</Link>
        <Link href="/travel">Travel & parking →</Link>
        <Link href="/panels/submit">Propose a session →</Link>
      </div>
    </ProgramPage>
  );
}
