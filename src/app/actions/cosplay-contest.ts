"use server";

import { randomBytes } from "node:crypto";
import { deliverSubmission } from "@/lib/forms/deliver";
import { checkFormRateLimit } from "@/lib/forms/rate-limit";
import { isHoneypotTriggered, readString } from "@/lib/forms/validate";
import { parseIdempotencyKey } from "@/lib/persistence/fields";
import { parseCosplayEntry } from "@/lib/cosplay-contest/schema";

export type CosplayEntryState = {
  status: "idle" | "success" | "error";
  message: string;
  reference?: string;
  fieldErrors: Record<string, string>;
};
const fail = (
  message: string,
  fieldErrors: Record<string, string> = {},
): CosplayEntryState => ({
  status: "error",
  message,
  fieldErrors,
});

export async function submitCosplayEntry(
  _previous: CosplayEntryState,
  data: FormData,
): Promise<CosplayEntryState> {
  if (isHoneypotTriggered(data))
    return {
      status: "success",
      message: "Thank you for your interest.",
      fieldErrors: {},
    };
  const parsed = parseCosplayEntry(data);
  if (!parsed.ok)
    return fail("Please check the highlighted fields.", parsed.errors);
  const limit = await checkFormRateLimit();
  if (!limit.ok)
    return fail(
      "Too many submissions. Please wait a few minutes and try again.",
    );
  const idempotency = parseIdempotencyKey(readString(data, "submissionId"));
  if (!idempotency) return fail("Please refresh the form and try again.");
  const f = parsed.fields;
  const reference = "MPF-COS-" + randomBytes(4).toString("hex").toUpperCase();
  const result = await deliverSubmission({
    kind: "cosplay_contest_entry",
    submittedAt: new Date().toISOString(),
    fields: {
      ...f,
      contestReference: reference,
      guardianConfirmed: parsed.guardianConfirmed ? "yes" : "not applicable",
    },
  });
  if (!result.ok)
    return fail(
      "We couldn’t send the entry. Retry or email hello@midwestpixelfest.com.",
    );
  return {
    status: "success",
    message:
      "Your contest application was sent for review. Organizers will confirm your division and slot separately.",
    reference,
    fieldErrors: {},
  };
}
