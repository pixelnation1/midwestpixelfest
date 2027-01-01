"use client";

import { useActionState, useEffect, useRef } from "react";
import { signal } from "@/components/promotion/FestivalSignals";
import { keepEntry } from "./keepEntry";
import { submitForm } from "@/app/actions/forms";
import { FormErrorProvider } from "@/components/forms/FormContext";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { FormStatus } from "@/components/forms/FormStatus";
import { HoneypotField } from "@/components/forms/HoneypotField";
import { Button } from "@/components/ui/Button";
import {
  ANALYTICS_EVENTS,
  trackEvent,
  type AnalyticsEventName,
} from "@/lib/analytics";
import type { FormKind } from "@/lib/forms/validate";
import { idleFormState } from "@/lib/forms/validate";

const EVENT_BY_KIND: Record<FormKind, AnalyticsEventName> = {
  newsletter: ANALYTICS_EVENTS.newsletter_signup,
  tournament_request: ANALYTICS_EVENTS.contact_submit,
  contact: ANALYTICS_EVENTS.contact_submit,
  vendor_interest: ANALYTICS_EVENTS.vendor_interest_submit,
  vendor_application: ANALYTICS_EVENTS.vendor_application_submit,
  sponsor_inquiry: ANALYTICS_EVENTS.sponsor_inquiry_submit,
  sponsor_commitment: ANALYTICS_EVENTS.sponsor_committed,
  sponsor_assets: ANALYTICS_EVENTS.sponsor_assets_received,
  volunteer_interest: ANALYTICS_EVENTS.volunteer_interest_submit,
  guest_inquiry: ANALYTICS_EVENTS.guest_inquiry_submit,
  press_inquiry: ANALYTICS_EVENTS.press_inquiry_submit,
  panel_submission: ANALYTICS_EVENTS.panel_submission_submit,
  cosplay_contest_entry: ANALYTICS_EVENTS.cosplay_contest_submit,
};

type InquiryFormProps = {
  kind: FormKind;
  submitLabel: string;
  successTitle: string;
  successNote?: string | null;
  successLinks?: Array<{ href: string; label: string }>;
  children: React.ReactNode;
  onFirstEdit?: () => void;
  getAnalyticsPayload?: () =>
    Record<string, string | number | boolean> | undefined;
  submitEventName?: AnalyticsEventName;
};

export function InquiryForm({
  kind,
  submitLabel,
  successTitle,
  successNote,
  successLinks,
  children,
  onFirstEdit,
  getAnalyticsPayload,
  submitEventName,
}: InquiryFormProps) {
  const [state, action, pending] = useActionState(submitForm, idleFormState);
  const form = useRef<HTMLFormElement>(null);
  const reported = useRef(false);
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.status === "idle") return;
    const target =
      state.status === "success"
        ? result.current
        : (form.current?.querySelector<HTMLElement>(
            '[aria-invalid="true"],[aria-describedby*="-error"]',
          ) ??
          form.current?.querySelector<HTMLElement>('[role="alert"]') ??
          form.current);
    if (target) {
      const details = target.closest("details");
      if (details) details.open = true;
      if (target.tabIndex < 0) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "center" });
    }
  }, [state]);

  useEffect(() => {
    if (state.status === "success" && !reported.current) {
      reported.current = true;
      if (kind === "vendor_application") signal("vendor_form_success");
      if (kind === "sponsor_inquiry") signal("sponsor_form_success");
      trackEvent(
        submitEventName ?? EVENT_BY_KIND[kind],
        getAnalyticsPayload?.(),
      );
    }
  }, [kind, state.status, getAnalyticsPayload, submitEventName]);

  if (state.status === "success") {
    return (
      <div ref={result}>
        <FormSuccess
          title={successTitle}
          message={state.message}
          note={successNote}
          links={successLinks}
        />
      </div>
    );
  }

  return (
    <FormErrorProvider errors={state.fieldErrors}>
      <form
        ref={form}
        action={action}
        onInputCapture={
          onFirstEdit
            ? (e) => {
                const el = e.target;
                if (el instanceof HTMLElement && el.getAttribute("name"))
                  onFirstEdit();
              }
            : undefined
        }
        onSubmit={keepEntry(action, pending)}
        className="relative space-y-6"
      >
        <input type="hidden" name="kind" value={kind} />

        <HoneypotField />
        <FormStatus status={state.status} message={state.message} />
        {state.status === "error" && !Object.keys(state.fieldErrors).length && (
          <a
            href="mailto:hello@midwestpixelfest.com"
            className="inline-block break-all text-cyan underline"
          >
            Email hello@midwestpixelfest.com
          </a>
        )}
        {children}
        <Button
          type="submit"
          size="lg"
          disabled={pending}
          className="w-full sm:w-auto"
        >
          {pending ? "Sending…" : submitLabel}
        </Button>
      </form>
    </FormErrorProvider>
  );
}
