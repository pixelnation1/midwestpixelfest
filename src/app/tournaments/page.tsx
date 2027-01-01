import { Circuit } from "@/components/tournaments/Circuit";
import Link from "next/link";
import { ProgramPage } from "@/components/program/ProgramPage";
import { createPageMetadata } from "@/lib/seo";
import { TournamentDirectory } from "@/components/tournaments/TournamentDirectory";
import { listPublicTournaments } from "@/lib/persistence/tournaments";
export const dynamic = "force-dynamic";
export const metadata = createPageMetadata({
  title: "Gaming Tournaments in Kansas | Midwest Pixel Fest 2027",
  description:
    "Find tournament listings for October 16–17 in Emporia, Kansas. Check formats, entry fees and signups. <Link className="text-cyan underline" href="/tickets">Convention admission</Link>{" "}
        and tournament registration are separate.",
  path: "/tournaments",
});
export default async function TournamentDirectoryPage() {
  const events = await listPublicTournaments();
  return (
    <ProgramPage
      section="tournaments"
      title="Tournament"
      accent="central"
      photo="gaming/arcade-cabinet-controls"
      intro="Find your game, check the rules and sign up when registration opens. Follow your bracket here once organizers publish results."
      action={["#competition", "Explore competitions"]}
    >
      <Circuit published={events.map(event=>event.slug)} />
      <section id="board">
        <TournamentDirectory tournaments={events} />
      </section>
      <p className="mt-6 text-muted">
        Convention admission and tournament registration are separate. Check the
        listing for entry fees and payment instructions. This site does not
        collect tournament fees.
      </p>
      <section className="mt-12 border border-cyan/30 bg-ink-2 p-6 sm:p-8">
        <p className="font-pixel text-[11px] uppercase tracking-wider text-cyan">
          How organized play works
        </p>
        <h2 className="mt-3 font-display text-3xl uppercase tracking-wide text-paper">
          From signup to the final match
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [
              "01",
              "Find a confirmed tournament",
              "Review the game rules, format and entry conditions.",
            ],
            [
              "02",
              "Register your player or team",
              "Save your reference number. If full, you may join an available waitlist.",
            ],
            [
              "03",
              "Check in with event staff",
              "Arrive within the event's published check-in window. Organizers confirm attendance.",
            ],
            [
              "04",
              "Play and follow results",
              "Official brackets, match scores and standings appear after organizer publication.",
            ],
          ].map(([num, title, description]) => (
            <article key={num}>
              <p className="font-pixel text-xs text-gold">{num}</p>
              <h3 className="mt-3 font-display text-xl uppercase text-paper">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/gaming#free-play"
          className="inline-flex min-h-11 items-center border border-cyan px-5 py-3 font-display text-sm uppercase text-cyan"
        >
          Find free play
        </Link>
        <Link
          href="/schedule"
          className="inline-flex min-h-11 items-center border border-cyan px-5 py-3 font-display text-sm uppercase text-cyan"
        >
          Event schedule
        </Link>
        <Link
          href="/code-of-conduct"
          className="inline-flex min-h-11 items-center border border-cyan px-5 py-3 font-display text-sm uppercase text-cyan"
        >
          Code of Conduct
        </Link>
      </div>
    </ProgramPage>
  );
}
