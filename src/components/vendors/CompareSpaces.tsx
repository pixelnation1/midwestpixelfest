"use client";
import { BoothPlanner } from "./BoothPlanner";
import { useState } from "react";
import { EventCta } from "@/components/cta/EventCta";
import { ANALYTICS_EVENTS } from "@/lib/analytics";
import {
  ctaForVendorSpace,
  getCosplayVendorApplyCta,
  vendorSpaces,
  formatVendorPrice,
} from "@/lib/vendors";
import { spacePrice } from "@/lib/marketplace";
export function CompareSpaces({
  founding,
  online,
}: {
  founding: boolean;
  online: boolean;
}) {
  const [cosplay, setCosplay] = useState(false);
  return (
    <>
      <label className="market-switch">
        <input
          type="checkbox"
          checked={cosplay}
          onChange={(e) => setCosplay(e.target.checked)}
        />{" "}
        Apply as a cosplay creator for any space
      </label>
      <ul className="market-rows">
        {vendorSpaces.map((space) => {
          const cta = cosplay
            ? getCosplayVendorApplyCta()
            : ctaForVendorSpace(space);
          const price = spacePrice(space, founding);
          const channel = cosplay
            ? "cosplay"
            : space.id === "artistAlley"
              ? "artist"
              : "vendor";
          const href =
            cta.external || cta.mode !== "apply"
              ? cta.href
              : cta.href + "?space=" + space.id;
          return (
            <li key={space.id}>
              <div>
                <h3>{space.name}</h3>
                <p>
                  {space.dimensions ? space.dimensions + " ft" : "Table space"}{" "}
                  · {space.inclusions.at(-1)}
                  <small className="booth-status">
                    {cta.mode === "apply"
                      ? online
                        ? "Applications open · Placement by review"
                        : "Ask by email · Placement by review"
                      : "Interest list only"}
                  </small>
                </p>
              </div>
              <div>
                <strong>{formatVendorPrice(price)}</strong>
                <small>
                  {price === space.regular
                    ? "Regular rate"
                    : "Regular " + formatVendorPrice(space.regular)}
                </small>
              </div>
              <div role="group" aria-label={space.name}>
                <EventCta
                  href={href}
                  external={cta.external}
                  className="market-request"
                  label={
                    cta.mode === "apply"
                      ? !online
                        ? "Ask about space"
                        : cosplay
                          ? "Cosplay application"
                          : "Request space"
                      : cta.label
                  }
                  eventName={ANALYTICS_EVENTS.vendor_space_select}
                  eventPayload={{ channel, space_id: space.id }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <BoothPlanner
        online={online}
        founding={founding}
        cosplay={cosplay}
        setCosplay={setCosplay}
      />
    </>
  );
}
