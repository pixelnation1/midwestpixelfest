"use client";
import { useState, useRef } from "react";
import { ConsentCheckbox } from "@/components/forms/ConsentCheckbox";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Select } from "@/components/forms/Select";
import { TextArea } from "@/components/forms/TextArea";
import { TextInput } from "@/components/forms/TextInput";
import { formOptionLists } from "@/lib/forms/options";
import { FIELD_LIMITS } from "@/lib/forms/validate";
import { guestTracks, appearanceDays } from "@/lib/guest-path";
import { guestSignal } from "@/components/guests/GuestActions";
export function GuestInquiryForm({
  track = "talent",
}: {
  track?: keyof typeof guestTracks;
}) {
  const [agent, setAgent] = useState(track === "agency");
  const [category, setCategory] = useState<string>(guestTracks[track].category);
  const started = useRef(false);
  return (
    <InquiryForm
      kind="guest_inquiry"
      submitLabel="Send guest inquiry"
      successTitle="Guest inquiry received"
      successNote="Our team will review your proposal. Please wait for written confirmation before announcing an appearance or booking travel."
      successLinks={[
        { href: "/guests", label: "Guest lineup" },
        { href: "/contact", label: "Contact us" },
      ]}
      onFirstEdit={() => {
        if (!started.current) {
          started.current = true;
          guestSignal("inquiry_start");
        }
      }}
    >
      <fieldset>
        <legend>Who’s getting in touch?</legend>
        <div className="guest-fields">
          {[
            ["self", "I’m the guest"],
            ["agency", "I represent a guest"],
          ].map(([value, title]) => (
            <label className="guest-mode" key={value}>
              <input
                type="radio"
                name="representation"
                value={value}
                checked={agent === (value === "agency")}
                onChange={() => setAgent(value === "agency")}
              />
              {title}
            </label>
          ))}
        </div>
      </fieldset>
      <section className="guest-fields">
        <TextInput
          id="guest-name"
          name="name"
          label={agent ? "Representative name" : "Your name"}
          required
          autoComplete="name"
          maxLength={FIELD_LIMITS.short}
        />
        <TextInput
          id="guest-email"
          name="email"
          label="Contact email"
          type="email"
          required
          autoComplete="email"
          maxLength={FIELD_LIMITS.email}
        />
        {agent && (
          <TextInput
            id="guest-agency"
            name="agency"
            label="Agency or management company"
            autoComplete="organization"
            maxLength={FIELD_LIMITS.medium}
          />
        )}
        <TextInput
          id="guest-stage"
          name="stageName"
          label={
            agent ? "Guest’s professional name" : "Stage or professional name"
          }
          required={agent}
          maxLength={FIELD_LIMITS.short}
        />
        <Select
          id="guest-category"
          name="category"
          label="Guest category"
          required
          options={formOptionLists.guestCategories}
          defaultValue={guestTracks[track].category}
          onValueChange={setCategory}
        />
        <Select
          id="guest-days"
          name="availability"
          label="Availability"
          options={appearanceDays}
        />
        <TextInput
          id="guest-website"
          name="website"
          label="Website or media kit link"
          autoComplete="url"
          maxLength={FIELD_LIMITS.url}
        />
        <TextInput
          id="guest-social"
          name="social"
          label="Social profile link"
          maxLength={FIELD_LIMITS.url}
        />
      </section>
      <TextArea
        id="guest-why"
        name="why"
        label="Proposed appearance"
        hint={
          category === "Author"
            ? "Describe a reading, writing workshop or Q&A and the audience it would suit."
            : category === "Voice talent"
              ? "Propose a live reading, voice workshop, panel or signing."
              : "What would fans get to see or do? Include the format and approximate length."
        }
        required
        rows={4}
        maxLength={FIELD_LIMITS.message}
      />
      <TextArea
        id="guest-bio"
        name="bio"
        label="Bio and selected credits"
        rows={3}
        maxLength={FIELD_LIMITS.bio}
      />
      <TextArea
        id="guest-needs"
        name="needs"
        label="Appearance requirements"
        hint="Include any fee expectations, travel needs, equipment or signing arrangements. Leave out payment information."
        rows={3}
        maxLength={FIELD_LIMITS.message}
      />
      <ConsentCheckbox />
    </InquiryForm>
  );
}
