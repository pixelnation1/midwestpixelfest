import {
  findPackageByInquiryLabel,
  NOT_SURE_LEVEL,
  sponsorshipInterestAreas,
  sponsorshipOpportunities,
} from "./sponsorships";
export function inquiryArea(id: unknown) {
  const name = sponsorshipOpportunities.find((o) => o.id === id)?.name;
  return sponsorshipInterestAreas.find((area) => area === name);
}
export function inquiryTier(label: unknown) {
  if (label === NOT_SURE_LEVEL) return "unsure";
  return typeof label === "string"
    ? (findPackageByInquiryLabel(label)?.id ?? "unselected")
    : "unselected";
}
