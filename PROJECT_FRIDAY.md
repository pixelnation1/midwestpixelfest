# midwestpixelfest handoff

Use this file to resume work on `main`. Check the live branch before acting. A commit alone does not establish completion, test success or deployment.

## Phase notes

### Part 2 COMPLETE • SEO Phases 1D–1F • 2027-01-02

Skip Part 2 on subsequent monitoring runs. Part 1 continues unchanged. [ba73985](https://github.com/pixelnation1/midwestpixelfest/commit/ba73985c97544eff046528ecaeb283176c6881bc) and handoff refresh e08284b reached production READY. Verified /travel on the production domain with eight origins. Chromium replay of production markup, CSS and JS at 320, 390 and 1440 px passed all eight directions to Memorial Union, both kit voices with square and wide links, and email/weekend and facebook/launch ticket visits through the Ticketleap link. Intercepted ticket_page and ticketleap_click headers retained both tags. No live orders or analytics events. Checkout destination resolved. No order attribution or GA4 verification.

Private campaign reviewed for eight markets, travel guidance, subscriber email, eight dated posts and two approval-dependent announcements. KC Fandom venue correction verified. FestKit still shows old copy. City, state tourism and Visit Emporia publication unverified. Do not resubmit. Hold outreach, individual names and Buffer publication pending clearance and dedicated channels. Recheck venue, prices, availability and approvals before distribution.

### SEO Phase 1E and 1F • 2027-01-02

Added Omaha, NE and Springfield, MO to the existing route picker to cover all eight markets. Four isolated trip tests passed using the venue constant from site.ts. Chromium replay with the candidate origins passed at 320, 390 and 1440 px. All 14 distinct campaign destinations on the festival domain returned HTTP 200. KC Fandom shows the updated location. FestKit copy is still stale. No repeat submissions or distribution. Production verification recorded above.

### Press Phase 2A verification • 2027-01-01

Revision ed029c6 deployed READY to production. Live Chromium at 1440px and touch emulation at 390px downloaded all ten files and ZIP successfully (one canceled mobile download on the initial run, full rerun passed). No horizontal overflow including 320px. ZIP passed CRC checks, all seven images and text matched individual downloads, both PDFs rendered identically. Verified image dimensions and transparent corners. No outstanding release steps.

### Press Phase 2A • 2027-01-01

Added listing, display, square, story and transparent logo downloads to the existing static kit. Retained social JPG, original logo and documents. Three kit tests passed, all 11 routes rendered locally, dimensions and ZIP integrity checked. Production unverified pending deployment and desktop/mobile checks.

### SEO Phase 1D • 2027-01-01

Public exhibitor kit at /exhibitor-kit, social PNG downloads, captions, profile metadata and per-profile referral events. Only the approved exhibitors array drives names. Nate requires individual clearance and dedicated festival Buffer channels. No public names or posts yet. Facebook queue reviewed with no matching spotlight. Ten targeted tests with isolated public data and eight image renders passed locally. b22b372 deployed via 55b1232 READY. All four generic PNG endpoints served attachments on production. Unknown profile art returned 404. Browser replay with deployed HTML/JS/CSS and locally rendered PNGs passed at 320, 390, 768 and 1440 px for directory, kit, spotlight and ticket handoff. Verified file bytes and clipboard. Test-only fixture covered both personalized perspectives and attribution through outbound checkout and source reset. No live purchases or named profiles.

### SEO Phases 1E and 1F • 2027-01-01

Eight-market prospect research, travel copy, email, eight dated social drafts and two announcement templates prepared privately in PixelFest-Regional-Ticket-Campaign.html. Nine tagged and travel URLs returned HTTP 200. No outreach authorized. Check prior threads before any future approved sends. City of Emporia, Kansas Tourism and Visit Emporia received one listing each. No indexed result found yet. Convention Scene denied automated submission. Do not retry or duplicate. KC Fandom and FestKit correction requests already sent. Next run should check public placement and corrections, validate final links and any newly authorized changes, then end growth work if only holds remain. Existing read-only monitoring continues. Hold names for individual approval and Buffer for dedicated festival accounts and further authorization. Ticketleap checkout clicks are not sales. No GA4 ID confirmed. See docs/exhibitor-marketing.md.

### SEO Phase 1B • 2027-01-01

Search and paid referral labels, vendor and sponsor success responses, privacy copy and validation tests. Eight targeted tests passed. Production HTML/CSS replay before deploy checked nine pages at 320/390/768/1440 without horizontal overflow. 34da891 deployed via 205f27d READY. Chromium replay of deployed scripts and markup at all four widths with 4x CPU slowdown captured Google referral on ticket page, pass selection, weekend Ticketleap click and Artist Alley link. Requests intercepted locally, no actual order or submission. No real-user performance data. No production GA4 ID found. First-party counts are log events, not orders. Next connect confirmed GA4 stream and validate Ticketleap, successful form receipts and real-world mobile metrics.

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

- 2027-01-02 · [ba73985c97](https://github.com/pixelnation1/midwestpixelfest/commit/ba73985c97544eff046528ecaeb283176c6881bc) · <code>SEO Phase 1E and 1F: complete eight-city trip planner with Omaha and Springfield</code>

### Recent changes, newest first

- 2027-01-02 · [ba73985c97](https://github.com/pixelnation1/midwestpixelfest/commit/ba73985c97544eff046528ecaeb283176c6881bc) · <code>SEO Phase 1E and 1F: complete eight-city trip planner with Omaha and Springfield</code>
- 2027-01-01 · [88eb999173](https://github.com/pixelnation1/midwestpixelfest/commit/88eb999173100710e92b8ca47953865c26da9a69) · <code>Press Phase 2A: record production download and responsive checks [skip ci]</code>
- 2027-01-01 · [ed029c6a2e](https://github.com/pixelnation1/midwestpixelfest/commit/ed029c6a2ec98fba14aa5f00de6d31228b531235) · <code>Press Phase 2A: expand festival artwork and ZIP for media and social channels</code>
- 2027-01-01 · [2fac52f8e1](https://github.com/pixelnation1/midwestpixelfest/commit/2fac52f8e1cc70c9b816aa537821f96647941a2e) · <code>SEO Phase 1D–1F: record production checks, campaign work and publication holds [skip ci]</code>
- 2027-01-01 · [b22b3725d7](https://github.com/pixelnation1/midwestpixelfest/commit/b22b3725d7b6ecb853a0208f64bb1f644e76fdab) · <code>SEO Phase 1D: launch public exhibitor kits, profile art and referral attribution</code>
- 2027-01-01 · [986bca9d0e](https://github.com/pixelnation1/midwestpixelfest/commit/986bca9d0e267ba70bb963017e1596318699c7d8) · <code>SEO Phase 1B: record deployment and browser verification [skip ci]</code>
- 2027-01-01 · [34da891d9c](https://github.com/pixelnation1/midwestpixelfest/commit/34da891d9c51049d2bc88fac15d49e9401794f03) · <code>SEO Phase 1B: attribute festival actions to search and track successful form responses</code>
- 2027-01-01 · [aee3009e53](https://github.com/pixelnation1/midwestpixelfest/commit/aee3009e530c92aea2decc431f189805a281730a) · <code>Keep admission link in tournament copy and metadata plain text</code>
- 2027-01-01 · [6ed9886085](https://github.com/pixelnation1/midwestpixelfest/commit/6ed9886085f2d595a295e85bc7607e23b4ca898c) · <code>Clarify festival search results, show current booth rates and link programs to admission</code>
- 2027-01-01 · [db3486eed2](https://github.com/pixelnation1/midwestpixelfest/commit/db3486eed2a3289a0d1c0a99f2157bf5bcaf2857) · <code>Publish planned Artist Alley footprint, furniture and display guidance</code>
<!-- friday:end -->
