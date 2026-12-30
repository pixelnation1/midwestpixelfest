# midwestpixelfest handoff

Use this file to resume work on `main`. Check the live branch before acting. A commit alone does not establish completion, test success or deployment.

## Phase notes

- **Current phase** — Phase 1L, vendor and sponsorship acquisition, 2026-12-29.
- **Completed** — All five spaces compared with costs and break-even orders, application status, carryover of space and extra requests, sponsor benefit finder, two-page PDF with QR code and inquiry link, and referral events. Vendor and sponsor pages check intake availability and offer prefilled email drafts when online intake is unavailable.
- **Checks** — Build, lint, 116 tests passed. Six Chromium widths from 320 to 1440 px with configured local webhook and simulated unavailable storage. Three vendor and six sponsor mock submissions with validation retries. PDF content and QR decode checked at 390 and 1440 px.
- **Deployment** — Vercel 973ce5c and 6791706 READY. Live Chromium at 320, 390, 768, 900, 1024 and 1440 px confirmed calculator, selected benefits, inquiry email fallbacks and intercepted tracking. PDF downloaded and QR decoded on desktop and mobile. Verified metadata on 51 sitemap pages and 13 social previews. Production form storage blocked.
- **Decisions** — No unverified inventory or attendance numbers. Application status is separate from booth approval. Only selections carry forward, not sales or expense assumptions. Existing storage-before-notification requirement preserved. Email draft clicks are not submissions.
- **Open items** — Supabase project midwestpixelfest reported INACTIVE and restart was blocked by outstanding billing. Public guest and exhibitor reads failed in production logs. After billing resolution restore and verify database connectivity, listings and form persistence. No live submission or email sent.
- **Next** — Resolve Supabase billing and recheck online intake before moving on.

## Repository activity

Updated on default-branch pushes, with a daily catch-up and manual run available in Actions. Keep phase notes above this section. Earlier entries remain in Git history.

<!-- friday:start -->
### Latest phase reference

- 2026-12-29 · [973ce5c827](https://github.com/pixelnation1/midwestpixelfest/commit/973ce5c827b7dd1a3392409d91f3a3a914e55fd6) · <code>Phase 1L: add exhibitor budgets, sponsor benefit finder, prospectus and intake fallback</code>

### Recent changes, newest first

- 2026-12-29 · [973ce5c827](https://github.com/pixelnation1/midwestpixelfest/commit/973ce5c827b7dd1a3392409d91f3a3a914e55fd6) · <code>Phase 1L: add exhibitor budgets, sponsor benefit finder, prospectus and intake fallback</code>
- 2026-12-29 · [ad572ccc0a](https://github.com/pixelnation1/midwestpixelfest/commit/ad572ccc0ab44bfeea7af155b85a4b46f6884166) · <code>docs: record Phase 1K production verification [skip ci]</code>
- 2026-12-29 · [a667ee7bae](https://github.com/pixelnation1/midwestpixelfest/commit/a667ee7bae5e2f8c6c587a7a0f1068756309ff56) · <code>Phase 1K: compare admission costs, share group estimates and track Ticketleap handoffs</code>
- 2026-12-29 · [d19c36351d](https://github.com/pixelnation1/midwestpixelfest/commit/d19c36351db5380032d4648696f9277f7fe036b9) · <code>docs: record Phase 1J production verification [skip ci]</code>
- 2026-12-29 · [9a013e6ace](https://github.com/pixelnation1/midwestpixelfest/commit/9a013e6ace1267a6d86dab3fe4fd0e3aab6b6192) · <code>Phase 1J: publish festival press kit, organizer profile, sponsor recognition and calendar</code>
- 2026-12-29 · [7aa6f7e8b2](https://github.com/pixelnation1/midwestpixelfest/commit/7aa6f7e8b25c286bf4e049b05c77a30db2cb6c93) · <code>docs: record Phase 1I production verification [skip ci]</code>
- 2026-12-29 · [8660c5969d](https://github.com/pixelnation1/midwestpixelfest/commit/8660c5969dc5ccb92dac47a17642abd2bdd98d33) · <code>Phase 1I: promote the festival, improve search and track ticket handoffs</code>
- 2026-12-29 · [53a5151af0](https://github.com/pixelnation1/midwestpixelfest/commit/53a5151af01cba71c5df915f575bf962394851b5) · <code>docs: record Phase 1H production verification [skip ci]</code>
- 2026-12-29 · [ed2c42461f](https://github.com/pixelnation1/midwestpixelfest/commit/ed2c42461ff79c2a5bfac772f28f7bbfc2fbc8ab) · <code>Phase 1H: connect attendee travel, family access, local stops and floor planning</code>
- 2026-12-29 · [1d4e067a37](https://github.com/pixelnation1/midwestpixelfest/commit/1d4e067a37eb2a62fdf27fa40f8931d3c1dbb27f) · <code>docs: record Phase 1G production verification [skip ci]</code>
<!-- friday:end -->
