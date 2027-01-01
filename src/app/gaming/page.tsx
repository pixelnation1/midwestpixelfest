import Link from "next/link";
import { ProgramPage } from "@/components/program/ProgramPage";
import { createPageMetadata } from "@/lib/seo";
import Image from "next/image";
export const metadata = createPageMetadata({
  title: "Retro Gaming & Trading Cards | Midwest Pixel Fest 2027",
  description:
    "Bring a deck or grab a controller in Emporia, Kansas, October 16–17. Explore planned arcade games, console free play and tabletop sessions. Check tournament rules.",
  path: "/gaming",
});

export default function GamingPage() {
  return (
    <ProgramPage
      section="gaming"
      title="Gaming &"
      accent="free play"
      photo="community/friends-console-play"
      intro="Bring a deck or share a controller at Webb Hall in Emporia, Kansas, October 16–17. Explore the play areas we’re planning for the weekend."
      action={["/tournaments", "Tournaments"]}
    >
      <nav aria-label="Gaming areas" className="program-links">
        {[
          ["free-play", "Free play"],
          ["retro-gaming", "Retro"],
          ["console-gaming", "Console"],
          ["tcg", "Trading cards"],
          ["tabletop", "Tabletop"],
          ["tournaments", "Competitions"],
        ].map(([id, name]) => (
          <Link key={id} href={"#" + id}>
            {name} ↓
          </Link>
        ))}
      </nav>
      <div className="game-zones">
        {[
          [
            "free-play",
            "Free play",
            "gaming/arcade-cabinet-controls",
            "Looking for a quick round between panels? We’re planning casual stations where you can meet another player without entering a bracket. Station hours and rotation rules will follow.",
            "/schedule",
            "Plan your stops",
          ],
          [
            "retro-gaming",
            "Retro arcade",
            "hero/retro-arcade-cabinets",
            "Revisit the games you grew up with or introduce someone to their first arcade controls. We’ll list specific cabinets and classic systems once confirmed.",
            "/schedule#updates",
            "Get lineup news",
          ],
          [
            "console-gaming",
            "Console multiplayer",
            "community/friends-console-play",
            "Bring a rival or find a new one for local multiplayer. Check the tournament board for competitive titles and controller rules before packing your gear.",
            "/tournaments",
            "Check competitions",
          ],
          [
            "tcg",
            "Trading card games",
            "tcg/tcg-players-table",
            "Bring a sleeved deck, counters and a playmat for casual games. Pokémon, Magic: The Gathering and One Piece are under consideration. Check the listings for confirmed formats, entry costs and deck rules.",
            "/tournaments",
            "Find card events",
          ],
          [
            "tabletop",
            "Tabletop & RPGs",
            "tabletop/tabletop-dice-session",
            "Try a board game with friends or look for a guided demo. Hosted roleplaying sessions, player limits and any materials to bring will be announced as plans are finalized.",
            "/panels",
            "Explore workshops",
          ],
          [
            "tournaments",
            "Organized play",
            "tcg/mtg-match",
            "Ready for a bracket? Check game rules and player limits before registering. A convention pass alone doesn’t enter you in a tournament.",
            "/tournaments",
            "Tournament registration",
          ],
        ].map(([id, name, photo, note, href, link]) => (
          <article key={id} id={id}>
            <Image
              src={"/images/" + photo + ".jpg"}
              alt=""
              width={720}
              height={320}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div
              id={id === "console-gaming" ? "console-tournaments" : undefined}
            >
              <h2>{name}</h2>
              <p>{note}</p>
              <Link href={href}>{link} →</Link>
            </div>
          </article>
        ))}
      </div>
      <nav className="program-links" aria-label="Plan your gaming weekend">
        <Link href="/tickets">Compare admission passes →</Link>
        <Link href="/exhibitors">Browse exhibitors →</Link>
        <Link href="/vendors">Sell games or cards →</Link>
      </nav>
    </ProgramPage>
  );
}
