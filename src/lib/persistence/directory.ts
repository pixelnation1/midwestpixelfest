import { exhibitors, partners } from "@/content/festival";
export type { PublicVendorCard } from "@/content/festival";
export async function listPublishedVendors() {
  return exhibitors;
}
export async function getPublishedVendorById(id: string) {
  return exhibitors.find((v) => v.id === id) ?? null;
}
export async function listPublishedSponsors() {
  return partners;
}
