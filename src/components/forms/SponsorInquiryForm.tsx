"use client";

import { inquiryTier } from "@/lib/sponsor-path";
import { useState, useRef, useCallback } from "react";
import { Checkbox, CheckboxGroup } from "@/components/forms/Checkbox";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Select } from "@/components/forms/Select";
import { TextArea } from "@/components/forms/TextArea";
import { TextInput } from "@/components/forms/TextInput";
import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics";
import { FIELD_LIMITS } from "@/lib/forms/validate";
import {
  findPackageByInquiryLabel,
  OTHER_INTEREST_VALUE,
  getSponsorshipLevelOptions,
  isCustomSponsorshipSelection,
  sponsorshipInterestAreas,
} from "@/lib/sponsorships";

type SponsorInquiryFormProps = {
  defaultLevel?: string;
  defaultArea?: string;
};

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-6 border border-line p-5 sm:p-6">
      <legend className="px-2 font-display text-lg uppercase tracking-wide text-paper">
        {title}
      </legend>
      {description ? <p className="text-sm text-muted">{description}</p> : null}
      {children}
    </fieldset>
  );
}

export function SponsorInquiryForm({
  defaultLevel,
  defaultArea,
}: SponsorInquiryFormProps) {
  const [level, setLevel] = useState(defaultLevel ?? "");
  const [showOther, setShowOther] = useState(false);
  const chosen=findPackageByInquiryLabel(level);
  const showCustomAmount = isCustomSponsorshipSelection(level);

  const started = useRef(false);
  const payload = useCallback(() => ({ tier: inquiryTier(level) }), [level]);
  function firstEdit() {
    if (started.current) return;
    started.current = true;
    const el = document.getElementById(
      "sponsor-partnership",
    ) as HTMLSelectElement | null;
    const tier = inquiryTier(el?.value);
    trackEvent(ANALYTICS_EVENTS.sponsor_inquiry_start, { tier });
    void fetch("/sponsors/inquiry/activity", {
      method: "POST",
      headers: { "x-mpf-tier": tier },
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
    }).catch(() => {});
  }
  return (
    <InquiryForm
      onFirstEdit={firstEdit}
      getAnalyticsPayload={payload}
      kind="sponsor_inquiry"
      submitLabel="Send Sponsorship Inquiry"
      successTitle="Sponsorship Inquiry Received"
      successNote="If your sponsorship is accepted, you'll receive confirmation and payment instructions before your sponsorship is finalized."
      successLinks={[
        { href: "/sponsors", label: "Return to Sponsors" },
        { href: "/", label: "Explore Midwest Pixel Fest" },
      ]}
    >
      {chosen&&<p className="rounded-lg border border-line bg-panel p-5 text-paper"><strong className="text-gold">{level}</strong> · {chosen.shortDescription} <a className="text-cyan underline" href="#sponsor-partnership">Change level</a></p>}
      <FormSection title="Your contact details">
        <div className="partner-fields">
          <TextInput
            id="sponsor-company"
            name="company"
            label="Organization"
            required
            autoComplete="organization"
            maxLength={FIELD_LIMITS.medium}
          />
          <TextInput
            id="sponsor-contact"
            name="contactName"
            label="Your name"
            required
            autoComplete="name"
            maxLength={FIELD_LIMITS.short}
          />
          <TextInput
            id="sponsor-email"
            name="email"
            label="Email"
            type="email"
            required
            autoComplete="email"
            maxLength={FIELD_LIMITS.email}
          />
          <TextInput
            id="sponsor-phone"
            name="phone"
            label="Phone"
            type="tel"
            autoComplete="tel"
            maxLength={FIELD_LIMITS.phone}
          />
        </div>
      </FormSection>
      <FormSection title="Your sponsorship">
        <Select
          id="sponsor-partnership"
          name="partnership"
          label="Preferred level"
          required
          options={getSponsorshipLevelOptions()}
          defaultValue={defaultLevel}
          onValueChange={setLevel}
          hint="Choose Not Sure Yet if you’d like a recommendation."
        />
        {showCustomAmount ? (
          <TextInput
            id="sponsor-proposed-amount"
            name="proposedAmount"
            label="Proposed Sponsorship Amount"
            hint="Optional. Do not enter card or bank numbers."
            maxLength={FIELD_LIMITS.short}
          />
        ) : null}
        <CheckboxGroup
          legend="Areas of interest"
          name="areas"
          initialOption={defaultArea}
          options={sponsorshipInterestAreas}
          required={false}
          hint="Select every area that applies."
          onToggle={(value, checked) => {
            if (value === OTHER_INTEREST_VALUE) setShowOther(checked);
            if (checked) {
              trackEvent(ANALYTICS_EVENTS.sponsor_interest_area_select, {
                area: value,
              });
            }
          }}
        />
        {showOther ? (
          <TextInput
            id="sponsor-other-interest"
            name="otherInterest"
            label="Other Interest"
            maxLength={FIELD_LIMITS.medium}
          />
        ) : null}
        <TextArea
          id="sponsor-notes"
          name="notes"
          label="What would you like to accomplish?"
          hint="Share your goals, audience or an idea for the weekend."
          rows={4}
          maxLength={FIELD_LIMITS.message}
        />
      </FormSection>
      <details
        className="partner-extra"
        onInvalidCapture={(e) => {
          e.currentTarget.open = true;
        }}
      >
        <summary>
          Business address, public listing and logo contact (optional)
        </summary>
        <p>
          Use these fields if you already know how you’d like to be listed or
          who will supply your logo. We’ll ask for artwork after approval.
        </p>
        <div className="partner-fields">
          <TextInput
            id="sponsor-title"
            name="title"
            label="Title / Position"
            autoComplete="organization-title"
            maxLength={FIELD_LIMITS.short}
          />
          <TextInput
            id="sponsor-website"
            name="website"
            label="Website"
            type="text"
            autoComplete="url"
            maxLength={FIELD_LIMITS.url}
          />
          <TextInput
            id="sponsor-address"
            name="address"
            label="Business Address"
            autoComplete="street-address"
            maxLength={FIELD_LIMITS.medium}
          />
          <div className="grid gap-6 sm:grid-cols-3">
            <TextInput
              id="sponsor-city"
              name="city"
              label="City"
              autoComplete="address-level2"
              maxLength={FIELD_LIMITS.short}
            />
            <TextInput
              id="sponsor-state"
              name="state"
              label="State"
              autoComplete="address-level1"
              maxLength={FIELD_LIMITS.short}
            />
            <TextInput
              id="sponsor-zip"
              name="zip"
              label="ZIP"
              autoComplete="postal-code"
              maxLength={20}
            />
          </div>
          <TextInput
            id="sponsor-display-name"
            name="displayName"
            label="Display Name"
            maxLength={FIELD_LIMITS.medium}
          />
          <TextInput
            id="sponsor-display-link"
            name="displayLink"
            label="Website / Social Link"
            type="text"
            maxLength={FIELD_LIMITS.url}
          />
          <TextInput
            id="sponsor-marketing-contact"
            name="marketingContact"
            label="Marketing / Logo Contact Name"
            maxLength={FIELD_LIMITS.short}
          />
          <TextInput
            id="sponsor-marketing-email"
            name="marketingEmail"
            label="Marketing / Logo Contact Email"
            type="email"
            maxLength={FIELD_LIMITS.email}
          />
        </div>
      </details>
      <p className="text-sm text-muted">
        Submitting a sponsorship inquiry does not create a contract, require
        payment, reserve inventory, guarantee exclusivity, or activate benefits.
        Sponsorship recognition begins after an approved sponsorship is
        finalized, payment is received, and required marketing materials are
        provided.
      </p>

      <Checkbox
        id="contactConsent"
        name="contactConsent"
        required
        label="I understand this inquiry does not create a sponsorship agreement."
      />
    </InquiryForm>
  );
}
