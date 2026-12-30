"use client";
import { signal } from "@/components/promotion/FestivalSignals";
import { useState } from "react";
import { EventCta } from "@/components/cta/EventCta";
import { ANALYTICS_EVENTS } from "@/lib/analytics";
import {
  getComparisonPackages,
  getComparisonBenefits,
  getPackageBenefit,
  packagePriceDisplay,
  inquiryHrefForPackage,
  isPackageSelectable,
  availabilityLabel,
  showBenefitComparison,
  type SponsorshipPackage,
} from "@/lib/sponsorships";
const levels = getComparisonPackages();
import { matchesForBenefit, highlights } from "@/lib/sponsor-guide";
function name(p: SponsorshipPackage) {
  return p.name.replace(" Sponsor", "");
}
function Ask({ p }: { p: SponsorshipPackage }) {
  return isPackageSelectable(p) ? (
    <EventCta
      href={inquiryHrefForPackage(p)}
      label={"Ask about " + name(p)}
      className="fest-ticket"
      eventName={ANALYTICS_EVENTS.sponsor_package_select}
      eventPayload={{ package_id: p.id }}
    />
  ) : (
    <b>Sold out</b>
  );
}
export function LevelExplorer() {
  const [pair, setPair] = useState([1, 2]);
  const [goal, setGoal] = useState("");
  const benefit = getComparisonBenefits().find((b) => b.id === goal);
  const matches = benefit ? matchesForBenefit(benefit.id) : [];
  return (
    <>
      <section className="partner-block" id="packages">
        <div className="partner-title">
          <h2>Sponsorship levels</h2>
          {showBenefitComparison && <a href="#compare">Compare benefits ↓</a>}
        </div>
        <div className="benefit-picker">
          <label>
            Which benefit matters most?
            <select
              value={goal}
              onChange={(e) => {
                const item = getComparisonBenefits().find(
                  (b) => b.id === e.target.value,
                );
                setGoal(e.target.value);
                if (item) {
                  signal("benefit_search");
                  const options = matchesForBenefit(item.id).map((p) =>
                    levels.findIndex((l) => l.id === p.id),
                  );
                  if (options.length)
                    setPair([
                      options[0],
                      options[1] ?? (options[0] === 0 ? 1 : options[0] - 1),
                    ]);
                }
              }}
            >
              <option value="">Choose a benefit</option>
              {getComparisonBenefits().map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label}
                </option>
              ))}
            </select>
          </label>
          <div aria-live="polite">
            {benefit ? (
              <>
                {matches.length ? (
                  <>
                    <strong>{matches.map((p) => name(p)).join(" · ")}</strong>
                    <p>
                      {name(matches[0])} starts at{" "}
                      {packagePriceDisplay(matches[0])}.{" "}
                      {getPackageBenefit(matches[0], benefit.id).status ===
                      "included"
                        ? "This benefit is included."
                        : "This opportunity requires approval and is subject to availability."}
                    </p>
                    <a href="#compare">View the comparison ↓</a>
                  </>
                ) : (
                  <a href="/sponsors/inquiry">Ask about custom options →</a>
                )}
              </>
            ) : (
              <p>
                Find the first level that fits your goals, then compare the
                details side by side.
              </p>
            )}
          </div>
        </div>
        <div className="tier-grid">
          {levels.map((p) => (
            <article key={p.id} id={p.slug}>
              <h3>{name(p)}</h3>
              <strong>{packagePriceDisplay(p)}</strong>
              {availabilityLabel(p.availability) && (
                <small>{availabilityLabel(p.availability)}</small>
              )}
              <p>{highlights[p.id] ?? p.shortDescription}</p>
              <Ask p={p} />
            </article>
          ))}
        </div>
        <p>
          Have a specific idea?{" "}
          <a href="#custom-sponsorship">Explore custom partnerships</a> or{" "}
          <a href="/sponsors/inquiry?level=Not%20Sure%20Yet">
            ask for help choosing a level
          </a>
          .
        </p>
      </section>
      {showBenefitComparison && (
        <section id="compare" className="partner-block">
          <h2>Compare two levels</h2>
          <p>
            Choose any two packages. “Available” requires approval and depends
            on space or scheduling. “Priority” gives first consideration. A dash
            means the benefit is outside that package.
          </p>
          <table className="tier-table">
            <caption className="sr-only">
              Sponsorship benefits by selected level
            </caption>
            <thead>
              <tr>
                <th scope="col">Benefit</th>
                {pair.map((idx, i) => (
                  <th key={i} scope="col">
                    <select
                      aria-label={i === 0 ? "First level" : "Second level"}
                      value={idx}
                      onChange={(e) => {
                        signal("sponsor_compare");
                        const next = Number(e.target.value);
                        setPair(
                          pair.map((n, j) =>
                            j === i ? next : n === next ? idx : n,
                          ),
                        );
                      }}
                    >
                      {levels.map((p, j) => (
                        <option key={p.id} value={j}>
                          {name(p)}
                        </option>
                      ))}
                    </select>
                    <span>{packagePriceDisplay(levels[idx])}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {getComparisonBenefits().map((b) => (
                <tr
                  key={b.id}
                  className={goal === b.id ? "benefit-focus" : undefined}
                >
                  <th scope="row">{b.label}</th>
                  {pair.map((idx) => {
                    const cell = getPackageBenefit(levels[idx], b.id);
                    return (
                      <td key={idx} data-status={cell.status}>
                        <b>{cell.label}</b>
                        {cell.detail && <p>{cell.detail}</p>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pair-actions">
            {pair.map((i) => (
              <Ask key={i} p={levels[i]} />
            ))}
          </div>
          <p>
            Naming rights and category exclusivity require a separate written
            agreement. Sponsor space depends on venue layout and approval. For a
            sales booth, <a href="/vendors">see vendor pricing</a>.
          </p>
        </section>
      )}
    </>
  );
}
