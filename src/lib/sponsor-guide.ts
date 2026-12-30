import {
  getComparisonPackages,
  getPackageBenefit,
  isPackageSelectable,
  type BenefitId,
} from "./sponsorships";
export function matchesForBenefit(id: BenefitId) {
  return getComparisonPackages().filter(
    (p) =>
      isPackageSelectable(p) &&
      getPackageBenefit(p, id).status !== "not_included",
  );
}
export const highlights: Record<string, string> = {
  community:
    "Website listing, digital recognition and a group social thank-you.",
  bronze: "Enhanced logo placement and general event signage.",
  silver: "A dedicated social post and recognition in digital event materials.",
  gold: "Prominent signage and additional social recognition. Ask about on-site space.",
  presenting:
    "Premier logo placement and custom planning with the festival team.",
};
