import "server-only";
import { isOperationalResendConfigured } from "./mail-config";
import { sendOperationalEmail } from "./email";
import { deliverNewsletterSignup } from "./newsletter";
import type { FormKind } from "./validate";
import type { DeliveryPayload, DeliveryResult } from "./types";
export type { DeliveryPayload, DeliveryResult };
export function isFormDeliveryConfigured(kind: FormKind) {
  return Boolean(kind) && isOperationalResendConfigured();
}
export async function deliverSubmission(
  payload: DeliveryPayload,
): Promise<DeliveryResult> {
  if (payload.kind === "newsletter") return deliverNewsletterSignup(payload);
  return sendOperationalEmail(payload);
}
