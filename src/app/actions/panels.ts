"use server";
import { randomBytes } from "node:crypto";
import { checkFormRateLimit } from "@/lib/forms/rate-limit";
import { isHoneypotTriggered, readString } from "@/lib/forms/validate";
import { deliverSubmission } from "@/lib/forms/deliver";
import { parseIdempotencyKey } from "@/lib/persistence/fields";
import { parsePanelSubmission } from "@/lib/panels/schema";

export type PanelSubmissionState = {
  status: "idle" | "success" | "error";
  message: string;
  reference?: string;
  fieldErrors: Record<string, string>;
};
const fail = (
  message: string,
  fieldErrors: Record<string, string> = {},
): PanelSubmissionState => ({ status: "error", message, fieldErrors });

export async function submitPanelProposal(
  _previous: PanelSubmissionState,
  formData: FormData,
): Promise<PanelSubmissionState> {
  if (isHoneypotTriggered(formData)) {
    return {
      status: "success",
      message: "Thanks for your proposal.",
      fieldErrors: {},
    };
  }
  const parsed = parsePanelSubmission(formData);
  if (!parsed.ok)
    return fail("Please correct the highlighted fields.", parsed.errors);
  const rate = await checkFormRateLimit();
  if (!rate.ok)
    return fail("Too many submissions. Please try again in a few minutes.");
  const idempotencyKey = parseIdempotencyKey(
    readString(formData, "submissionId"),
  );
  if (!idempotencyKey) return fail("Refresh this page and try again.");

  const f = parsed.fields;
  const reference = `MPF-PNL-${randomBytes(4).toString("hex").toUpperCase()}`;
  const result = await deliverSubmission({
    kind: "panel_submission",
    submittedAt: new Date().toISOString(),
    fields: {
      ...f,
      panelReference: reference,
      contactConsent: "yes",
      panelAck: "yes",
    },
  });
  if (!result.ok)
    return fail(
      "We couldn’t send the proposal. Retry or email hello@midwestpixelfest.com.",
    );
  return {
    status: "success",
    message:
      "Your proposal was sent for review. A panel slot and reimbursement are subject to approval.",
    reference,
    fieldErrors: {},
  };
}
