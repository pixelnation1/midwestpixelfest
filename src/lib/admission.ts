import { ticketProducts } from "./site";
export type Pass = (typeof ticketProducts)[number]["id"];
export type Counts = Record<Pass, number>;
// Ticketleap listing checked Dec 29, 2026. The order-level 3% is calculated off-site.
export const serviceCents: Counts = {
  weekend: 160,
  saturday: 140,
  sunday: 130,
  kids: 0,
};
export const emptyCounts: Counts = {
  weekend: 0,
  saturday: 0,
  sunday: 0,
  kids: 0,
};
export const money = (cents: number) => "$" + (cents / 100).toFixed(2);
export function subtotal(counts: Counts) {
  let admission = 0,
    fees = 0;
  for (const pass of ticketProducts) {
    const count = counts[pass.id];
    admission += count * pass.price * 100;
    fees += count * serviceCents[pass.id];
  }
  return { admission, fees, total: admission + fees };
}

// Each public Ticketleap price level has a 10-ticket transaction limit.
export const passLimit = 10;
export const bothDays = subtotal({
  ...emptyCounts,
  saturday: 1,
  sunday: 1,
}).total;
export const weekendCost = subtotal({ ...emptyCounts, weekend: 1 }).total;
export function comparePasses(counts: Counts) {
  const pairs = Math.min(
    counts.saturday,
    counts.sunday,
    passLimit - counts.weekend,
  );
  return {
    saved: counts.weekend * (bothDays - weekendCost),
    pairs,
    possible: pairs * (bothDays - weekendCost),
    switched: {
      ...counts,
      saturday: counts.saturday - pairs,
      sunday: counts.sunday - pairs,
      weekend: counts.weekend + pairs,
    },
  };
}
export function planPath(counts: Counts) {
  return "/tickets#plan=" + ticketProducts.map((p) => counts[p.id]).join("-");
}
export function readPlan(hash: string): Counts | null {
  const parts = /^#plan=(10|[0-9])-(10|[0-9])-(10|[0-9])-(10|[0-9])$/.exec(
    hash,
  );
  if (!parts) return null;
  const [weekend, saturday, sunday, kids] = parts.slice(1).map(Number);
  return weekend + saturday + sunday + kids
    ? { weekend, saturday, sunday, kids }
    : null;
}

export function groupOptions(paid: number, kids: number) {
  if (
    !Number.isInteger(paid) ||
    paid < 1 ||
    paid > passLimit ||
    !Number.isInteger(kids) ||
    kids < 0 ||
    kids > passLimit
  )
    return [];
  return (["weekend", "saturday", "sunday"] as const).map((id) => {
    const counts = { ...emptyCounts, [id]: paid, kids };
    const cost = subtotal(counts);
    return {
      id,
      counts,
      ...cost,
      savings: id === "weekend" ? paid * (bothDays - weekendCost) : 0,
    };
  });
}
