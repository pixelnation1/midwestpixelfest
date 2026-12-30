"use client";
import { GroupCompare } from "./GroupCompare";
import { signal } from "@/components/promotion/FestivalSignals";
import { ShareLink } from "@/components/promotion/ShareLink";
import { useState, useRef, useEffect } from "react";
import { TicketCta } from "@/components/cta/TicketCta";
import { getTicketAction } from "@/lib/tickets";
import { ticketProducts, event } from "@/lib/site";
import {
  emptyCounts,
  comparePasses,
  passLimit,
  readPlan,
  planPath,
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
  const [shared, setShared] = useState(false);
  const [ended, setEnded] = useState(false);
  const { saved, pairs, possible, switched } = comparePasses(counts);
  const summary = selected
    .map((p) => counts[p.id] + " × " + p.name.replace(" General Admission", ""))
    .join(" · ");
  const category = !selected.length
    ? "quick"
    : counts.kids
      ? admission
        ? "family"
        : "kids"
      : selected.length > 1
        ? "mixed"
        : counts.weekend
          ? "weekend"
          : "single";
  useEffect(() => {
    function restore() {
      const plan = readPlan(location.hash);
      if (!plan) return;
      setCounts(plan);
      setShared(true);
      signal("plan_opened");
    }
    restore();
    window.addEventListener("hashchange", restore);
    const check = () => setEnded(Date.now() >= Date.parse(event.endDate));
    check();
    const interval = window.setInterval(check, 30000);
    return () => {
      window.removeEventListener("hashchange", restore);
      window.clearInterval(interval);
    };
  }, []);
  function update(next: Counts) {
    if (readPlan(location.hash))
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
    setShared(false);
    setCounts(next);
  }
  function change(id: Pass, delta: number) {
    if (delta > 0 && !started.current) {
      started.current = true;
      signal("pass_selected");
    }
    update({
      ...counts,
      [id]: Math.min(passLimit, Math.max(0, counts[id] + delta)),
    });
  }
  return (
    <section className="pass-plan" aria-label="Admission planner">
      <div className="pass-choices">
        <h2>Choose your passes</h2>
        <p>
          Compare a group below or{" "}
          <a className="text-cyan underline" href="#weekend">
            choose individual passes
          </a>
          . You’ll select tickets again on Ticketleap.
        </p>
        {shared && (
          <p className="pass-alert" role="status">
            You opened a shared plan. Adjust it for your group before buying.
          </p>
        )}
        <div className="pass-dock">
          <span>
            {selected.length ? (
              <>
                <b>{money(total)}</b> subtotal
              </>
            ) : (
              "Ready to buy?"
            )}
          </span>
          <a href="#checkout" onClick={() => signal("plan_review")}>
            {ended
              ? "Event info"
              : checkout.external
                ? "Review & buy"
                : "Get updates"}{" "}
            ↓
          </a>
        </div>
        <GroupCompare
          apply={(next) => {
            update(next);
            signal("group_plan");
            document.getElementById("checkout")?.focus();
          }}
        />
        {ticketProducts.map(({ id, name, priceLabel, description, price }) => {
          const title = name.replace(" General Admission", "");
          return (
            <div className="pass-row" key={id} id={id}>
              <div>
                <h3>
                  {title} {id === "weekend" && <span>Both days</span>}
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
                  disabled={counts[id] >= passLimit}
                  onClick={() => change(id, 1)}
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
        {pairs > 0 && (
          <div className="pass-value">
            <strong>Same {pairs === 1 ? "person" : "people"} both days?</strong>
            <p>
              Swap {pairs} Saturday and {pairs} Sunday{" "}
              {pairs === 1 ? "pass" : "passes"} for {pairs} weekend{" "}
              {pairs === 1 ? "pass" : "passes"}. Keep separate tickets if
              different people are going each day.
            </p>
            <button
              onClick={() => {
                update(switched);
                signal("weekend_swap");
              }}
            >
              Switch &amp; save {money(possible)}
            </button>
          </div>
        )}
        <p className="pass-note">
          Up to 10 of each type per order. Children 12 and under need a free
          ticket and a paid adult.
        </p>
      </div>
      <aside id="checkout" tabIndex={-1}>
        <h2>Your estimate</h2>
        <div aria-live="polite" aria-atomic="true">
          {summary && <p className="pass-list">{summary}</p>}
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
          {saved > 0 && (
            <p className="pass-alert">
              You save <b>{money(saved)}</b> vs. separate day passes, including
              service fees.
            </p>
          )}
          {counts.kids > 0 && admission > 0 && (
            <p className="pass-list">
              {counts.kids} free{" "}
              {counts.kids === 1 ? "child ticket" : "child tickets"} included.
              Add these at checkout with a paid adult.
            </p>
          )}
          {counts.kids > 0 && !admission && (
            <p className="pass-alert">Kids need a paid adult to attend.</p>
          )}
        </div>
        <p>
          Ticketleap adds a <b>3% online transaction fee</b> to paid orders and
          shows the final total.
        </p>
        {ended ? (
          <p>The 2027 weekend has ended.</p>
        ) : checkout.external ? (
          <>
            <TicketCta
              intent="purchase"
              onClick={() => signal("ticketleap_click", category)}
              source="tickets_page"
              ticketType={selected.length === 1 ? selected[0].id : undefined}
              action={{ ...checkout, label: "Buy on Ticketleap" }}
              className="fest-ticket"
              size="lg"
            />
            <p>
              Opens in a new tab. Select your tickets there, including a free
              ticket for each child 12 or younger. Quantities don’t transfer.
            </p>
            <p className="pass-note">
              Ticketleap lists online sales through Oct 17, 2027 at 5 PM
              Central, subject to availability. Check there for current
              inventory before traveling.
            </p>
          </>
        ) : (
          <a href="#updates">Sales on hold · Get updates</a>
        )}
        <div className="pass-share">
          <h3>Going together?</h3>
          <p>
            {summary
              ? "Share these quantities so your group can review the cost. This link doesn’t reserve tickets."
              : "Invite friends to compare passes or add tickets above to share a group estimate."}
          </p>
          <ShareLink
            key={summary}
            title="Midwest Pixel Fest 2027"
            label={summary ? "Share this plan" : "Share tickets"}
            path={
              summary
                ? planPath(counts).replace("#", "?utm_campaign=group#")
                : "/tickets?utm_campaign=invite"
            }
            text={"October 16–17 in Emporia, KS. " + summary}
          />
          {!!summary && (
            <button onClick={() => update(emptyCounts)}>Clear estimate</button>
          )}
        </div>
      </aside>
    </section>
  );
}
