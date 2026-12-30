# midwestpixelfest handoff

Use this file to resume work on `main`. Check the live branch before acting. A commit alone does not establish completion, test success or deployment.

## Phase notes

- **Current phase** — Phase 1K, ticket comparisons, family savings and shared plans, 2026-12-29.
- **Completed** — Fee-aware comparison and optional switch for matching days, free child ticket guidance, mobile sticky subtotal and review action, shareable pass mix, clearer homepage and checkout actions, Ticketleap sales window and checkout segment reporting.
- **Checks** — Build, lint and 113 tests passed. Chromium 320, 390, 768, 900, 1024 and 1440 px passed family subtotal, swap, share and checkout checks after analytics initialized. A pre-hydration click missed the initial link event. Native sharing simulated, limit and expiry states tested at 390 and 1440 px.
- **Deployment** — Vercel a667ee7 and 7ee4be9 READY. Production Chromium passed all six widths, shared family plan recovery, service fee comparisons, checkout destination and tracking payloads. Test signals and outbound click intercepted. No purchase. Verified 51 sitemap pages and 13 social images.
- **Decisions** — Ticketleap listing checked Dec 29 on desktop and mobile. Service fees included in planner subtotals, 3% online order fee calculated by Ticketleap. No live inventory claims. Shared URLs contain bounded counts in the fragment. Logging adds plan review, shared plan opened, weekend switch and a coarse selection category at outbound click.
- **Open items** — No reservation or automatic quantity transfer. Ticketleap remains authoritative for limits, terms, pricing, sales and revenue. Recheck planner when the listing changes.
- **Next** — Phase 1K live. Wait for authorization before continuing.

## Repository activity

Updated on default-branch pushes, with a daily catch-up and manual run available in Actions. Keep phase notes above this section. Earlier entries remain in Git history.

<!-- friday:start -->
### Latest phase reference

- 2026-12-29 · [a667ee7bae](https://github.com/pixelnation1/midwestpixelfest/commit/a667ee7bae5e2f8c6c587a7a0f1068756309ff56) · <code>Phase 1K: compare admission costs, share group estimates and track Ticketleap handoffs</code>

### Recent changes, newest first

- 2026-12-29 · [a667ee7bae](https://github.com/pixelnation1/midwestpixelfest/commit/a667ee7bae5e2f8c6c587a7a0f1068756309ff56) · <code>Phase 1K: compare admission costs, share group estimates and track Ticketleap handoffs</code>
- 2026-12-29 · [d19c36351d](https://github.com/pixelnation1/midwestpixelfest/commit/d19c36351db5380032d4648696f9277f7fe036b9) · <code>docs: record Phase 1J production verification [skip ci]</code>
- 2026-12-29 · [9a013e6ace](https://github.com/pixelnation1/midwestpixelfest/commit/9a013e6ace1267a6d86dab3fe4fd0e3aab6b6192) · <code>Phase 1J: publish festival press kit, organizer profile, sponsor recognition and calendar</code>
- 2026-12-29 · [7aa6f7e8b2](https://github.com/pixelnation1/midwestpixelfest/commit/7aa6f7e8b25c286bf4e049b05c77a30db2cb6c93) · <code>docs: record Phase 1I production verification [skip ci]</code>
- 2026-12-29 · [8660c5969d](https://github.com/pixelnation1/midwestpixelfest/commit/8660c5969dc5ccb92dac47a17642abd2bdd98d33) · <code>Phase 1I: promote the festival, improve search and track ticket handoffs</code>
- 2026-12-29 · [53a5151af0](https://github.com/pixelnation1/midwestpixelfest/commit/53a5151af01cba71c5df915f575bf962394851b5) · <code>docs: record Phase 1H production verification [skip ci]</code>
- 2026-12-29 · [ed2c42461f](https://github.com/pixelnation1/midwestpixelfest/commit/ed2c42461ff79c2a5bfac772f28f7bbfc2fbc8ab) · <code>Phase 1H: connect attendee travel, family access, local stops and floor planning</code>
- 2026-12-29 · [1d4e067a37](https://github.com/pixelnation1/midwestpixelfest/commit/1d4e067a37eb2a62fdf27fa40f8931d3c1dbb27f) · <code>docs: record Phase 1G production verification [skip ci]</code>
- 2026-12-29 · [78f669a64e](https://github.com/pixelnation1/midwestpixelfest/commit/78f669a64e20b9f74b8829b8a404c19a447b6d08) · <code>Phase 1G: build weekend planner and refresh festival programming pages</code>
- 2026-12-29 · [41acb87250](https://github.com/pixelnation1/midwestpixelfest/commit/41acb87250d2c3885fb7c3df00313f94f25f74ab) · <code>docs: record Phase 1F production verification [skip ci]</code>
<!-- friday:end -->
