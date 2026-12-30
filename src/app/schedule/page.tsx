import {sessions} from "@/content/festival";
import { EmailSignup } from "@/components/home/EmailSignup";
import { ProgramPage } from "@/components/program/ProgramPage";
import { Planner } from "@/components/program/Planner";
import { createPageMetadata } from "@/lib/seo";
import {
  listPublicGuestExperiences,
  guestSessionLabel,
} from "@/lib/persistence/guest-experiences";
import { listPublicTournaments } from "@/lib/persistence/tournaments";
import { formatTournamentTime } from "@/lib/tournaments/model";
import { event } from "@/lib/site";
import { days, type Listing } from "@/lib/program";
import Link from "next/link";
export const dynamic = "force-dynamic";
export const metadata = createPageMetadata({
  title: "Schedule & Weekend Planner | Midwest Pixel Fest 2027",
  description:
    "Build your Midwest Pixel Fest weekend in Emporia, Kansas. Save activities and browse scheduled tournaments and guest appearances for October 16–17.",
  path: "/schedule",
});
export default async function SchedulePage() {
  const [guests, games] = await Promise.all([
    listPublicGuestExperiences(),
    listPublicTournaments(),
  ]);
  const events: Listing[] = [
    ...sessions,
    ...games
      .filter((t) => t.status !== "cancelled")
      .map((t) => ({
        id: "game-" + t.id,
        title: t.title,
        group: ["trading_cards", "tabletop"].includes(t.category)
          ? "Cards & tabletop"
          : "Gaming",
        href: "/tournaments/" + t.slug,
        date: t.event_date,
        start: t.start_time,
        time: formatTournamentTime(t.start_time),
        note: [t.game_title, t.location_notes].filter(Boolean).join(" · "),
      })),
    ...guests.flatMap((g) =>
      g.sessions.map((s) => ({
        id: "session-" + s.id,
        title: g.display_name + " · " + guestSessionLabel(s.session_type),
        group: "Guests",
        href: "/guests/" + g.slug,
        date: s.session_date,
        start: s.start_time,
        time:
          formatTournamentTime(s.start_time) +
          " – " +
          formatTournamentTime(s.end_time),
        note: s.location_label || "Location pending",
      })),
    ),
  ].filter((e) => days.includes(e.date));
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
        <Link href="/floor-map">Floor map →</Link>
        <Link href="/travel">Travel & parking →</Link>
        <Link href="/panels/submit">Propose a session →</Link>
      </div>
    </ProgramPage>
  );
}
