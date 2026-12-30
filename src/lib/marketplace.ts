import {
  foundingVendorDeadline,
  spacesForApplicationType,
  type OfficialApplicationType,
  type VendorSpace,
} from "./vendors";
export function foundingActive(now = new Date()) {
  return (
    now.toLocaleDateString("sv-SE", { timeZone: "America/Chicago" }) <=
    foundingVendorDeadline
  );
}
export function preferredSpace(
  type: OfficialApplicationType,
  requested: unknown,
) {
  const spaces = spacesForApplicationType(type);
  return (
    spaces.find((s) => s.id === requested) ??
    (spaces.length === 1 ? spaces[0] : undefined)
  );
}
export function spacePrice(space: VendorSpace, founding: boolean) {
  return founding && space.founding !== null ? space.founding : space.regular;
}
export function vendorChannel(type: OfficialApplicationType) {
  return type === "Vendor Hall"
    ? "vendor"
    : type === "Artist Alley"
      ? "artist"
      : "cosplay";
}
