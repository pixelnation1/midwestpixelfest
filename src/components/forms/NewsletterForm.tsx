"use client";

import { useRef } from "react";
import { signal, referral } from "@/components/promotion/FestivalSignals";
import { Checkbox } from "@/components/forms/Checkbox";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { TextInput } from "@/components/forms/TextInput";
import { FIELD_LIMITS } from "@/lib/forms/validate";

export function NewsletterForm() {
  const started = useRef(false);
  const source = useRef<HTMLInputElement>(null);
  return (
    <InquiryForm
      kind="newsletter"
      successNote="The festival team will review your request for guest, exhibitor and schedule updates."
      successLinks={[
        { href: "/tickets", label: "Compare passes" },
        { href: "/schedule", label: "Plan your weekend" },
      ]}
      onFirstEdit={() => {
        if (!started.current) {
          started.current = true;
          signal("signup_started");
          if (source.current) source.current.value = referral();
        }
      }}
      submitLabel="Join the List"
      successTitle="Update request received"
    >
      <input
        ref={source}
        type="hidden"
        name="campaignSource"
        defaultValue="direct"
      />
      <div>
        <TextInput
          id="newsletter-email"
          name="email"
          label="Email Address"
          type="email"
          required
          autoComplete="email"
          maxLength={FIELD_LIMITS.email}
        />
      </div>
      <Checkbox
        id="updatesConsent"
        name="updatesConsent"
        required
        label="I want updates about Midwest Pixel Fest."
      />
      <p className="text-sm text-muted">
        This sends your opt-in request to our team by email. Read our{" "}
        <a href="/privacy" className="underline">
          Privacy Policy
        </a>{" "}
        for how we use your information.
      </p>
    </InquiryForm>
  );
}
