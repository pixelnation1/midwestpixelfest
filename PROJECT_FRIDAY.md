# midwestpixelfest handoff

Use this file to resume work on `main`. Check the live branch before acting. A commit alone does not establish completion, test success or deployment.

## Phase notes

### Program Phase 1B • 2026-12-31

Competition previews, registration release settings, schedule link, gaming sponsor inquiry and a 30-second score feed. All listings closed. See docs/competition-series.md. Local webpack build and lint passed, 123 tests passed. Chromium preview tested 320/390/768/1440. Isolated 390/1440 synthetic results and registration with simulated email passed. 536b551 deployed via dd8e72b. Production selections, refresh and closed state passed at all four widths. Found server UTC vs Kansas footer mismatch at year boundary. Fixed via b6a88c8, production e1bc46d READY. Live Chromium retest passed at all four widths without hydration errors. Schedule, Gaming / Tournaments inquiry preselection and closed Cup route verified at 390 and 1440. Anonymous results require reviewed snapshot publication. No live inbox test, agreements, spending or prize promises. Next verify deployment and operators before activation.

### Earlier site work

- **Current phase** — Phase 1O, ticket sales and conversion improvements, 2026-12-30.
- **Completed** — Group comparisons with service fees, family totals, estimate sharing and campaign labels. Sticky header checkout shortcut, homepage family link, news and guest admission links, dated session links and expanded ticket FAQ.
- **Checks** — Build, lint and 121 tests passed. Ticketleap displayed all four pass options and separate 3% fee in Chromium mobile and desktop layouts. No purchase attempted.
- **Deployment** — Vercel d7665c5 and 26f0fef READY. Live Chromium at 320, 390, 768, 900, 1024 and 1440 px passed group totals, individual controls, swaps and shared plan restoration. Intercepted campaign signals in production tests. Verified guest, homepage, news and sticky checkout links and live Ticketleap handoff at 390 and 1440 px. All four Add controls available. Metadata checked across 51 pages and 13 preview images. No deployment errors logged during testing.
- **Decisions** — No database. Session campaign labels are allowlisted. Ticketleap controls inventory, fees and actual orders. See docs/ticketleap-2027.md. Picks are estimates and do not transfer into checkout.
- **Open items** — Ticketleap Event Info did not display the description or Webb Hall location during the check. Review in the organizer account. Publish approved floor plan and confirmed guest times when available.
- **Next** — Phase 1P guest announcements and promotional tools. Keep unconfirmed bookings private.

## Repository activity

Updated on default-branch pushes, with a daily catch-up and manual run available in Actions. Keep phase notes above this section. Earlier entries remain in Git history.

<!-- friday:start -->
### Latest phase reference

- 2026-12-31 · [b6a88c8b33](https://github.com/pixelnation1/midwestpixelfest/commit/b6a88c8b330d2437fcbc3e616072b0aca7c428df) · <code>Program Phase 1B: stabilize Kansas footer year during hydration and record live checks</code>

### Recent changes, newest first

- 2026-12-31 · [b6a88c8b33](https://github.com/pixelnation1/midwestpixelfest/commit/b6a88c8b330d2437fcbc3e616072b0aca7c428df) · <code>Program Phase 1B: stabilize Kansas footer year during hydration and record live checks</code>
- 2026-12-31 · [536b551563](https://github.com/pixelnation1/midwestpixelfest/commit/536b551563cd47910bab448c010b13204052e4a1) · <code>Program Phase 1B: add six competition previews, controlled registration releases and results board</code>
- 2026-12-30 · [7698d545f9](https://github.com/pixelnation1/midwestpixelfest/commit/7698d545f914a1ae06a77b9cd7158641e6159377) · <code>docs: record Phase 1O production verification [skip ci]</code>
- 2026-12-30 · [d7665c5731](https://github.com/pixelnation1/midwestpixelfest/commit/d7665c573181f65e701f6571ba9c5cd265963970) · <code>Phase 1O: compare group admission, connect guest announcements and measure ticket referrals</code>
- 2026-12-29 · [ee79ed9098](https://github.com/pixelnation1/midwestpixelfest/commit/ee79ed90985ed3020142930679bff830d6797657) · <code>docs: record Phase 1N production checks [skip ci]</code>
- 2026-12-29 · [df8ded8e96](https://github.com/pixelnation1/midwestpixelfest/commit/df8ded8e966958ee474149f34d3db96d9008fb2b) · <code>Phase 1N: connect the interactive floor map, weekend picks and offline day guide</code>
- 2026-12-29 · [694a1a2685](https://github.com/pixelnation1/midwestpixelfest/commit/694a1a268562eabae6f1829899385f622444a2f9) · <code>docs: record Phase 1M live contact form inbox verification [skip ci]</code>
- 2026-12-29 · [0dd01dfd28](https://github.com/pixelnation1/midwestpixelfest/commit/0dd01dfd284c5def0c9ffab392c5f4556950beed) · <code>docs: record Phase 1M production verification [skip ci]</code>
- 2026-12-29 · [89680e0ab1](https://github.com/pixelnation1/midwestpixelfest/commit/89680e0ab13e7fc2890b80f33c860f47606577c7) · <code>Phase 1M: run the festival website from reviewed files and email without database dependencies</code>
- 2026-12-29 · [158b219e17](https://github.com/pixelnation1/midwestpixelfest/commit/158b219e17ba1cc3f01019ff163346e5829ce6db) · <code>docs: record Phase 1L verification and database blocker [skip ci]</code>
<!-- friday:end -->
