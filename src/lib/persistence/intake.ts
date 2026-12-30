import "server-only";
import { isFormDeliveryConfigured } from "@/lib/forms/deliver";
export async function canReceive(
  kind: "vendor_application" | "sponsor_inquiry",
) {
  return isFormDeliveryConfigured(kind);
}
