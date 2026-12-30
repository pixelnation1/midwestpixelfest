"use client";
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
const highlights: Record<string, string> = {
  community:
    "Website listing, digital recognition and a group social thank-you.",
  bronze: "Enhanced logo placement and general event signage.",
  silver: "A dedicated social post and recognition in digital event materials.",
  gold: "Prominent signage and additional social recognition. Ask about on-site space.",
  presenting:
    "Premier logo placement and custom planning with the festival team.",
};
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
  return (
    <>
      <section className="partner-block" id="packages">
        <div className="partner-title">
          <h2>Sponsorship levels</h2>
          {showBenefitComparison && <a href="#compare">Compare benefits ↓</a>}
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
                <tr key={b.id}>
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
