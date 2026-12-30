"use client";
import { signal } from "@/components/promotion/FestivalSignals";
import { useState, useRef } from "react";
import { TicketCta } from "@/components/cta/TicketCta";
import { getTicketAction } from "@/lib/tickets";
import { ticketProducts } from "@/lib/site";
import {
  emptyCounts,
  money,
  serviceCents,
  subtotal,
  type Pass,
  type Counts,
} from "@/lib/admission";

export function PassPlanner() {
  const [counts, setCounts] = useState<Counts>(emptyCounts);
  const { admission, fees, total } = subtotal(counts);
  const selected = ticketProducts.filter((p) => counts[p.id]);
  const checkout = getTicketAction("purchase");
  const started = useRef(false);
  function change(id: Pass, delta: number) {
    if (delta > 0 && !started.current) {
      started.current = true;
      signal("pass_selected");
    }
    setCounts((prev) => ({ ...prev, [id]: Math.max(0, prev[id] + delta) }));
  }
  return (
    <section className="pass-plan" aria-label="Admission planner">
      <div>
        <h2>Choose your passes</h2>
        <p>
          Use + to estimate your group’s cost.{" "}
          <a href="#checkout" className="pass-jump">
            Skip to checkout
          </a>
        </p>
        {ticketProducts.map(({ id, name, priceLabel, description, price }) => {
          const title = name.replace(" General Admission", "");
          return (
            <div className="pass-row" key={id} id={id}>
              <div>
                <h3>
                  {title} {id === "weekend" && <span>Save $5</span>}
                </h3>
                <p>
                  {id === "saturday"
                    ? "Sat, Oct 16"
                    : id === "sunday"
                      ? "Sun, Oct 17"
                      : description}
                </p>
              </div>
              <div className="pass-cost">
                <strong>
                  {price ? money(price * 100 + serviceCents[id]) : priceLabel}
                </strong>
                <p>
                  {price
                    ? priceLabel + " + " + money(serviceCents[id]) + " fee"
                    : "One per child"}
                </p>
              </div>
              <div className="pass-step">
                <button
                  aria-label={"Remove one " + title + " ticket"}
                  disabled={!counts[id]}
                  onClick={() => change(id, -1)}
                >
                  −
                </button>
                <output aria-label={title + " quantity"}>{counts[id]}</output>
                <button
                  aria-label={"Add one " + title + " ticket"}
                  onClick={() => change(id, 1)}
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
        <p className="pass-note">
          Weekend admission saves $5 compared with buying both days separately,
          before fees.
        </p>
      </div>
      <aside id="checkout" tabIndex={-1}>
        <h2>Your estimate</h2>
        <div aria-live="polite" aria-atomic="true">
          {selected.length > 0 && (
            <p className="pass-list">
              {selected
                .map(
                  (p) =>
                    counts[p.id] +
                    " × " +
                    p.name.replace(" General Admission", ""),
                )
                .join(" · ")}
            </p>
          )}
          <dl>
            <div>
              <dt>Admission</dt>
              <dd>{money(admission)}</dd>
            </div>
            <div>
              <dt>Service fees</dt>
              <dd>{money(fees)}</dd>
            </div>
            <div>
              <dt>Subtotal</dt>
              <dd>{money(total)}</dd>
            </div>
          </dl>
          {counts.kids > 0 && !admission && (
            <p className="pass-alert">Kids need a paid adult to attend.</p>
          )}
        </div>
        <p>
          Ticketleap adds a <b>3% online transaction fee</b> to paid orders and
          shows the final total.
        </p>
        {checkout.external ? (
          <>
            <TicketCta
              intent="purchase"
              onClick={() => signal("ticketleap_click")}
              source="tickets_page"
              ticketType={selected.length === 1 ? selected[0].id : undefined}
              action={{ ...checkout, label: "Continue to Ticketleap" }}
              className="fest-ticket"
              size="lg"
            />
            <p>
              Opens in a new tab. Select your tickets there, including a free
              ticket for each child 12 or younger. Quantities don’t transfer.
            </p>
          </>
        ) : (
          <a href="#updates">Sales on hold · Get updates</a>
        )}
      </aside>
    </section>
  );
}
