import { competitions } from "@/content/festival";
export async function listPublicTournaments() {
  return competitions
    .filter((t) => t.is_published && t.status !== "draft")
    .map((t) =>
      t.bracket_published ? t : { ...t, matches: [], standings: [] },
    );
}
export async function getPublicTournamentBySlug(slug: string) {
  return (await listPublicTournaments()).find((t) => t.slug === slug) ?? null;
}
