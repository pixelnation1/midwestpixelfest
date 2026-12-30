import { spacePrice } from "./marketplace";
import { vendorPricing, type VendorSpace } from "./vendors";

export function quantity(raw: unknown, max: number) {
  if (typeof raw !== "string" || !/^\d{1,2}$/.test(raw) || Number(raw) > max)
    return null;
  return Number(raw);
}
export function dollars(raw: string) {
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(raw)) return null;
  return Math.round(Number(raw) * 100);
}
export function estimate(
  space: VendorSpace,
  founding: boolean,
  inputs: {
    badges: string;
    tables: string;
    expenses: string;
    sale: string;
    cost: string;
  },
) {
  const badges = quantity(inputs.badges, 20),
    tables = quantity(inputs.tables, 10);
  const expenses = dollars(inputs.expenses),
    sale = dollars(inputs.sale),
    cost = dollars(inputs.cost);
  if (
    badges === null ||
    tables === null ||
    expenses === null ||
    sale === null ||
    cost === null
  )
    return null;
  const booth = spacePrice(space, founding) * 100;
  const extras =
    (badges * vendorPricing.extraBadge + tables * vendorPricing.extraTable) *
    100;
  const fixed = booth + extras + expenses;
  const orders = sale > cost ? Math.ceil(fixed / (sale - cost)) : null;
  return {
    booth,
    extras,
    fixed,
    orders,
    revenue: orders === null ? null : orders * sale,
    contribution: sale - cost,
    badges,
    tables,
  };
}
