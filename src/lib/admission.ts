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
