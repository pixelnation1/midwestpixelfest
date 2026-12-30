"use client";
import { useState } from "react";
import { groupOptions, passLimit, money, type Counts } from "@/lib/admission";

export function GroupCompare({ apply }: { apply: (counts: Counts) => void }) {
  const [paid, setPaid] = useState(2);
  const [kids, setKids] = useState(0);
  const options = groupOptions(paid, kids);
  return (
    <section
      id="compare"
      className="group-compare"
      aria-label="Group price comparison"
    >
      <div className="group-head">
        <h3>Compare your group cost</h3>
        <div>
          {[true, false].map((adult) => (
            <label key={String(adult)}>
              {adult ? "Ages 13+" : "Kids 12 & under"}
              <select
                value={adult ? paid : kids}
                onChange={(e) =>
                  (adult ? setPaid : setKids)(Number(e.target.value))
                }
              >
                {Array.from(
                  { length: passLimit + (adult ? 0 : 1) },
                  (_, i) => i + (adult ? 1 : 0),
                ).map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>
      <p>
        Includes service fees. Ticketleap adds 3% online. Each child needs a
        free ticket and a paid adult must attend.
      </p>
      <div className="group-prices" aria-live="polite">
        {options.map(({ id, total, counts, savings }) => (
          <button key={id} type="button" onClick={() => apply(counts)}>
            <span>
              {id === "weekend"
                ? "Weekend"
                : id === "saturday"
                  ? "Saturday"
                  : "Sunday"}
            </span>
            <strong>{money(total)}</strong>
            <small>
              {savings
                ? "Both days"
                : "Oct " + (id === "saturday" ? "16" : "17")}
            </small>
            <b>Use plan →</b>
          </button>
        ))}
      </div>
      <p>
        Going both days? Weekend passes save{" "}
        <strong>{money(options[0].savings)}</strong> for this group compared
        with two single-day passes per person.
      </p>
      <p className="pass-note">
        Choosing a plan replaces your estimate below. For different arrival
        days, adjust individual passes.
      </p>
    </section>
  );
}
