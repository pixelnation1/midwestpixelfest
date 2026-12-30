"use server";

import { randomBytes } from "node:crypto";
import { checkFormRateLimit } from "@/lib/forms/rate-limit";
import {
  isHoneypotTriggered,
  readString,
  validateEmail,
  stripControlChars,
} from "@/lib/forms/validate";
import { parseIdempotencyKey } from "@/lib/persistence/fields";
import { listPublicTournaments } from "@/lib/persistence/tournaments";
import { deliverSubmission } from "@/lib/forms/deliver";
import {
  tournamentRegistrationAvailable,
  validatePlayerEligibility,
} from "@/lib/tournaments/model";

export type TournamentSignupState = {
  status: "idle" | "error" | "success";
  message: string;
  fieldErrors: Record<string, string>;
  reference?: string;
};
const fail = (
  message: string,
  fieldErrors: Record<string, string> = {},
): TournamentSignupState => ({
  status: "error",
  message,
  fieldErrors,
});
const safeText = (f: FormData, key: string, max: number): string => {
  const raw = readString(f, key);
  return stripControlChars(raw)
    .trim()
    .slice(0, max + 1);
};
export async function registerForTournament(
  _prev: TournamentSignupState,
  form: FormData,
): Promise<TournamentSignupState> {
  if (isHoneypotTriggered(form))
    return { status: "success", message: "Thank you.", fieldErrors: {} };
  const errors: Record<string, string> = {};
  const tournamentId = safeText(form, "tournamentId", 36);
  const idempotency = parseIdempotencyKey(readString(form, "submissionId"));
  const contactName = safeText(form, "contactName", 120);
  const email = safeText(form, "contactEmail", 254).toLowerCase();
  const playerName = safeText(form, "playerName", 100);
  const roster = safeText(form, "rosterNotes", 900);
  const ageBand = safeText(form, "ageBand", 20);
  const adultConfirmed = readString(form, "adultAck") === "on";
  const guardianConfirmed = readString(form, "guardianAck") === "on";
  const nameConsent = readString(form, "publicNameConsent") === "on";
  const rulesAck = readString(form, "rulesAck") === "on";
  const privacyAck = readString(form, "privacyAck") === "on";
  if (
    !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(tournamentId) ||
    !idempotency
  )
    return fail("Refresh the page and try again.");
  if (contactName.length < 2 || contactName.length > 120)
    errors.contactName = "Enter the adult contact's full name.";
  const emailError = validateEmail(email);
  if (emailError) errors.contactEmail = emailError;
  if (playerName.length < 2 || playerName.length > 100)
    errors.playerName =
      "Enter a player or team display name (2–100 characters).";
  if (roster.length > 900) errors.rosterNotes = "Shorten the roster notes.";
  if (!adultConfirmed)
    errors.adultAck = "An adult must complete this registration.";
  if (!rulesAck) errors.rulesAck = "Confirm that you have read the rules.";
  if (!privacyAck)
    errors.privacyAck =
      "Agree to event registration contact and the privacy policy.";
  if (!["adult", "minor", "under_13"].includes(ageBand))
    errors.ageBand = "Choose an age range.";
  if (Object.keys(errors).length)
    return fail("Please correct the highlighted fields.", errors);
  const rate = await checkFormRateLimit();
  if (!rate.ok)
    return fail("Too many registrations. Please try again in a few minutes.");
  const t = (await listPublicTournaments()).find(
    (game) => game.id === tournamentId,
  );
  if (
    !t ||
    !tournamentRegistrationAvailable(t, new Date()) ||
    (t.registeredCount >= t.capacity && !t.waitlist_enabled)
  )
    return fail("This tournament is closed to requests.");
  const reason = validatePlayerEligibility(
    ageBand,
    t.age_policy,
    guardianConfirmed,
  );
  if (reason) return fail(reason);
  const reference = "MPF-T-" + randomBytes(4).toString("hex").toUpperCase();
  const result = await deliverSubmission({
    kind: "tournament_request",
    submittedAt: new Date().toISOString(),
    fields: {
      tournament: t.title,
      tournamentReference: reference,
      contactName,
      email,
      playerName,
      roster,
      ageBand,
      adultConfirmed: "yes",
      guardianConfirmed: guardianConfirmed ? "yes" : "no",
      nameConsent: nameConsent ? "yes" : "no",
      rulesAck: "yes",
      privacyAck: "yes",
    },
  });
  if (!result.ok)
    return fail(
      "We couldn’t send your request. Retry or email hello@midwestpixelfest.com.",
    );
  return {
    status: "success",
    message:
      "The team will confirm your place or waitlist status by email. This request does not reserve a spot.",
    reference,
    fieldErrors: {},
  };
}
