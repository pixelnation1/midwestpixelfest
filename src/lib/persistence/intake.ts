import "server-only";
import { createSupabaseServiceClient } from "@/lib/supabase/admin";
import { isFormDeliveryConfigured } from "@/lib/forms/deliver";

// Mirror the storage-first submission policy. Read no attendee or applicant data.
export async function canReceive(
  kind: "vendor_application" | "sponsor_inquiry",
) {
  try {
    const client = createSupabaseServiceClient();
    if (!client) return isFormDeliveryConfigured(kind);
    const table =
      kind === "vendor_application" ? "vendor_applications" : "sponsorships";
    const { error } = await client
      .from(table)
      .select("id", { head: true })
      .limit(1)
      .abortSignal(AbortSignal.timeout(3000));
    return !error;
  } catch {
    return false;
  }
}
