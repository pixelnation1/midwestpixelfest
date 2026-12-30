import "server-only";
import { sendOperationalEmail } from "./email";
import { validateEmail } from "./validate";
import type { DeliveryPayload, DeliveryResult } from "./types";

// One opt-in request goes to the festival team. No broadcast or automatic subscription.
export async function deliverNewsletterSignup(
  payload: DeliveryPayload,
): Promise<DeliveryResult> {
  const { email, updatesConsent, firstName } = payload.fields;
  if (
    payload.kind !== "newsletter" ||
    typeof email !== "string" ||
    validateEmail(email.trim()) ||
    updatesConsent !== "yes"
  )
    return { ok: false, code: "delivery_failed" };
  return sendOperationalEmail({
    kind: "newsletter",
    submittedAt: payload.submittedAt,
    fields: {
      email: email.trim().toLowerCase(),
      firstName: typeof firstName === "string" ? firstName : "",
      updatesConsent: "I want updates about Midwest Pixel Fest.",
    },
  });
}
