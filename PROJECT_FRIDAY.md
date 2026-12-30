# midwestpixelfest handoff

Use this file to resume work on `main`. Check the live branch before acting. A commit alone does not establish completion, test success or deployment.

## Phase notes

- **Current phase** — Phase 1D, vendor acquisition and onboarding, 2026-12-29.
- **Completed** — New vendor landing page, three application paths, five weekend rates with credentials, cosplay routing, editable space preferences, section navigation, preservation of answers on validation errors and application tracking.
- **Checks** — Production build, lint and 87 tests passed. Chromium checks at 320, 390, 768, 900, 1024 and 1440 px. Tested all three paths and invalid submissions at 390 and 1440. All three synthetic submissions reached the isolated mock webhook, confirmation screen and submission log.
- **Deployment** — Vercel a67199b and 6766f0d READY. All 52 public pages reached. Production Chromium verified all six widths on Vendor Hall plus Artist Alley, cosplay and application hub at 390 and 1440 px. Test start signals intercepted in browser to keep live counts clean.
- **Decisions** — Existing prices, review process, agreements, payment and public directory permissions retained. Vercel runtime log mpf_vendor_funnel records channel (artist, vendor, cosplay) and stage (started on first edit, submitted after successful handling). Counts are events, not unique users. Use stored applications for authoritative totals. GA4 events are conditional on existing configuration.
- **Open items** — No live application, email, invoice or payment generated. Phase 1C external Ticketleap listing draft and refund policy still pending organizer access.
- **Next** — Phase 1D live. Phase 1E sponsorships awaits authorization.

## Repository activity

Updated on default-branch pushes, with a daily catch-up and manual run available in Actions. Keep phase notes above this section. Earlier entries remain in Git history.

<!-- friday:start -->
### Latest phase reference

- 2026-12-29 · [a67199bb47](https://github.com/pixelnation1/midwestpixelfest/commit/a67199bb4703d1c87bb2d383e6cd3f406f7dc53e) · <code>Phase 1D: compare vendor spaces, streamline applications and track conversions</code>

### Recent changes, newest first

- 2026-12-29 · [a67199bb47](https://github.com/pixelnation1/midwestpixelfest/commit/a67199bb4703d1c87bb2d383e6cd3f406f7dc53e) · <code>Phase 1D: compare vendor spaces, streamline applications and track conversions</code>
- 2026-12-29 · [4f89e95eb0](https://github.com/pixelnation1/midwestpixelfest/commit/4f89e95eb0cdcd5e8ee0bd732170af99822f49fa) · <code>docs: record Phase 1C production verification [skip ci]</code>
- 2026-12-29 · [d541d1c9de](https://github.com/pixelnation1/midwestpixelfest/commit/d541d1c9dec6926cff63faed3cf7130db7fc26eb) · <code>Phase 1C: redesign admission, group pricing and Ticketleap handoff</code>
- 2026-12-29 · [aec8347055](https://github.com/pixelnation1/midwestpixelfest/commit/aec8347055ffabb82f4bf66f878ddbdc59d190c4) · <code>docs: record Phase 1B production verification [skip ci]</code>
- 2026-12-29 · [e8c01be815](https://github.com/pixelnation1/midwestpixelfest/commit/e8c01be8157bf2bee668728ad7ec7589392d82e0) · <code>Phase 1B: redesign Midwest Pixel Fest homepage, navigation and public lineup</code>
- 2026-12-29 · [1bdca821e4](https://github.com/pixelnation1/midwestpixelfest/commit/1bdca821e482ffa82243fc5c6b7515be5210ef45) · <code>Phase 1A: keep marketplace photo within narrow phone screens and record production checks</code>
- 2026-12-29 · [1b008ac32c](https://github.com/pixelnation1/midwestpixelfest/commit/1b008ac32c95cef10a2b50963620e880eacc0940) · <code>Phase 1A: confirm Webb Hall and align admission, travel, news and exhibitor information</code>
- 2026-11-14 · [e84b653c81](https://github.com/pixelnation1/midwestpixelfest/commit/e84b653c819c25a40c4f880b2f8218b1b020a0a5) · <code>Open vendor applications and update recruitment messaging</code>
- 2026-11-10 · [ba4e595954](https://github.com/pixelnation1/midwestpixelfest/commit/ba4e5959541c6f7193febb25456f4926fbf8de39) · <code>Expand costume prop safety guide with vendor rules and FAQs</code>
- 2026-11-10 · [c3d19cb0bb](https://github.com/pixelnation1/midwestpixelfest/commit/c3d19cb0bba2a2e624eebd1bf5ea7357fe46209a) · <code>Build press credential guide and add media information to Info navigation</code>
<!-- friday:end -->
