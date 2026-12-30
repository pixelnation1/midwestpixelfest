"use client";
import { useState, useRef } from "react";
import { signal } from "@/components/promotion/FestivalSignals";
import { EventCta } from "@/components/cta/EventCta";
import { ANALYTICS_EVENTS } from "@/lib/analytics";
import {
  vendorSpaces,
  vendorPricing,
  ctaForVendorSpace,
  getCosplayVendorApplyCta,
} from "@/lib/vendors";
import { estimate } from "@/lib/booth-plan";
import { spacePrice } from "@/lib/marketplace";
const initial = {
  badges: "0",
  tables: "0",
  expenses: "0",
  sale: "25",
  cost: "10",
};
const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const money = (cents: number) => usd.format(cents / 100);
export function BoothPlanner({
  founding,
  online,
  cosplay,
  setCosplay,
}: {
  founding: boolean;
  online: boolean;
  cosplay: boolean;
  setCosplay: (v: boolean) => void;
}) {
  const [id, setId] = useState("standard10x10");
  const [inputs, setInputs] = useState(initial);
  const space = vendorSpaces.find((s) => s.id === id)!;
  const cta = cosplay ? getCosplayVendorApplyCta() : ctaForVendorSpace(space);
  const result = estimate(space, founding, inputs);
  const started = useRef(false);
  function begin() {
    if (!started.current) {
      started.current = true;
      signal("booth_estimate");
    }
  }
  const href =
    cta.external || cta.mode !== "apply"
      ? cta.href
      : cta.href +
        "?space=" +
        space.id +
        "&badges=" +
        (result?.badges ?? 0) +
        "&tables=" +
        (result?.tables ?? 0);
  const channel = cosplay
    ? "cosplay"
    : id === "artistAlley"
      ? "artist"
      : "vendor";
  return (
    <section id="booth-planner" className="booth-tool">
      <div>
        <p className="market-label">Weekend budget</p>
        <h2>What will it take to break even?</h2>
        <p>
          Try different spaces with the same sales assumptions. Replace the
          example amounts with your own estimates.
        </p>
        <label>
          Space
          <select
            value={id}
            onChange={(e) => {
              begin();
              setId(e.target.value);
            }}
          >
            {vendorSpaces.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} · {money(spacePrice(s, founding) * 100)}
              </option>
            ))}
          </select>
        </label>
        <div className="booth-fields">
          {(
            [
              [
                "badges",
                "Extra badges · $" + vendorPricing.extraBadge + " each",
                20,
              ],
              [
                "tables",
                "Extra tables · $" + vendorPricing.extraTable + " each",
                10,
              ],
              ["sale", "Average sale ($)", null],
              ["cost", "Cost per sale ($)", null],
              ["expenses", "Other weekend costs ($)", null],
            ] as const
          ).map(([key, label, max]) => (
            <label key={key}>
              {label}
              <input
                type="number"
                inputMode={max ? "numeric" : "decimal"}
                min={0}
                max={max ?? 9999999.99}
                step={max ? 1 : 0.01}
                value={inputs[key]}
                onChange={(e) => {
                  begin();
                  setInputs({ ...inputs, [key]: e.target.value });
                }}
              />
            </label>
          ))}
        </div>
        <p>
          Include merchandise and card fees in cost per sale. Put travel,
          lodging and staffing in weekend costs. Electricity pricing is pending.
        </p>
      </div>
      <aside>
        <h3>{space.name}</h3>
        <p>{space.inclusions.join(" · ")}</p>
        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <>
              <dl>
                {[
                  ["Space", result.booth],
                  ["Requested extras", result.extras],
                  ["Other costs", result.fixed - result.booth - result.extras],
                  ["Weekend cost", result.fixed],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{money(Number(value))}</dd>
                  </div>
                ))}
              </dl>
              {result.orders !== null && result.revenue !== null ? (
                <>
                  <strong>
                    {result.orders.toLocaleString("en-US")}{" "}
                    {result.orders === 1 ? "sale" : "sales"} to break even
                  </strong>
                  <p>
                    {money(result.revenue)} in sales at{" "}
                    {money(result.contribution)} left per order after costs.
                    Rounded up to whole sales.
                  </p>
                </>
              ) : (
                <p>
                  Each sale must bring in more than it costs to cover your
                  weekend expenses.
                </p>
              )}
            </>
          ) : (
            <p>
              Enter 0–20 badges, 0–10 tables and nonnegative dollar amounts with
              up to two decimal places.
            </p>
          )}
        </div>
        <label className="market-switch">
          <input
            type="checkbox"
            checked={cosplay}
            onChange={(e) => setCosplay(e.target.checked)}
          />{" "}
          Apply as a cosplay creator
        </label>
        <p className="booth-status">
          {cta.mode === "apply"
            ? online
              ? "Applications open · Placement requires approval"
              : "Email inquiries · Placement requires approval"
            : "Interest list only"}
        </p>
        {result && (
          <EventCta
            href={href}
            external={cta.external}
            label={
              cta.mode === "apply"
                ? online
                  ? "Apply with these choices"
                  : "Ask about this space"
                : cta.label
            }
            className="fest-ticket"
            eventName={ANALYTICS_EVENTS.vendor_space_select}
            eventPayload={{ channel, space_id: space.id }}
          />
        )}
        <p>
          Only your space and requested extras carry over. Sales and expense
          estimates stay on this page. Applying is free and does not hold a
          booth.
        </p>
        <button
          type="button"
          onClick={() => {
            setInputs(initial);
            setId("standard10x10");
            setCosplay(false);
          }}
        >
          Reset example
        </button>
      </aside>
    </section>
  );
}
