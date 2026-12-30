export const days = ["2027-10-16", "2027-10-17"];
export type Listing = {
  id: string;
  title: string;
  group: string;
  href: string;
  note: string;
  date?: string;
  start?: string;
  time?: string;
};
export const interests: Listing[] = [
  {
    id: "play",
    title: "Arcade & free play",
    group: "Gaming",
    href: "/gaming#free-play",
    note: "Pick up a controller for a casual round, or revisit a favorite console.",
  },
  {
    id: "cards",
    title: "Trading card games",
    group: "Cards & tabletop",
    href: "/gaming#tcg",
    note: "Pack a favorite deck and find out which formats to watch for.",
  },
  {
    id: "board",
    title: "Tabletop & RPGs",
    group: "Cards & tabletop",
    href: "/gaming#tabletop",
    note: "Explore board games, demos and roleplaying with a new group.",
  },
  {
    id: "competition",
    title: "Tournaments",
    group: "Gaming",
    href: "/tournaments",
    note: "Check the competition board for games, brackets and registration.",
  },
  {
    id: "contest",
    title: "Cosplay contest",
    group: "Cosplay",
    href: "/cosplay/contest",
    note: "Explore divisions, judging and how to enter on your own or with friends.",
  },
  {
    id: "social",
    title: "Cosplay meetups",
    group: "Cosplay",
    href: "/cosplay#meetups",
    note: "Meet other makers and review photography and prop guidelines.",
  },
  {
    id: "talks",
    title: "Panels & workshops",
    group: "Programming",
    href: "/panels",
    note: "Explore fan discussions and hands-on workshops or pitch a session.",
  },
  {
    id: "guests",
    title: "Guest appearances",
    group: "Guests",
    href: "/guests",
    note: "Follow the lineup for signing sessions and photo opportunities.",
  },
  {
    id: "market",
    title: "Vendor hall & Artist Alley",
    group: "Marketplace",
    href: "/exhibitors",
    note: "Find exhibitors, artists and collectibles to look for in the hall.",
  },
];
export function selectListings(
  rows: Listing[],
  day: string,
  group: string,
  saved: string[] | null,
) {
  return rows
    .filter(
      (r) =>
        (!day || r.date === day) &&
        (!group || r.group === group) &&
        (!saved || saved.includes(r.id)),
    )
    .sort((a, b) =>
      ((a.date ?? "z") + (a.start ?? "")).localeCompare(
        (b.date ?? "z") + (b.start ?? ""),
      ),
    );
}
export function readPlan(value: string | null): string[] {
  try {
    const ids = JSON.parse(value ?? "[]");
    return Array.isArray(ids)
      ? [...new Set(ids.filter((id): id is string => typeof id === "string"))]
      : [];
  } catch {
    return [];
  }
}
