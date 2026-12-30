import { sessions } from "@/content/festival";
import {
  listPublicGuestExperiences,
  guestSessionLabel,
} from "@/lib/persistence/guest-experiences";
import { listPublicTournaments } from "@/lib/persistence/tournaments";
import { formatTournamentTime } from "@/lib/tournaments/model";

import { days, type Listing } from "@/lib/program";
export async function weekendEvents() {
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
  return events;
}
