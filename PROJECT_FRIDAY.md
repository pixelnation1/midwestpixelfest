# midwestpixelfest handoff

Use this file to resume work on `main`. Check the live branch before acting. A commit alone does not establish completion, test success or deployment.

## Phase notes

- **Current phase** — Phase 1I, search visibility, social sharing and conversion tracking, 2026-12-29.
- **Completed** — Homepage event graph, per-section social metadata, 13 static JPEG previews, accurate sitemap dates and open vendor routes, public guest and exhibitor promotion, sharing, email-only consent signup, ticket and referral events. Reduced font preloads and footer prefetching.
- **Checks** — Build, lint and 106 tests passed. Chromium 320, 390, 768, 900, 1024 and 1440 px. Mock signups and published guest and vendor listings. Checked all local sitemap canonicals, preview URLs, article and event markup. Ticketleap checkout URL opened without purchase.
- **Deployment** — Vercel 8660c59 and 36f5080 READY. Live checks passed for 50 unique sitemap pages, titles, canonicals, OG and Twitter images, event and article placement, 13 JPEG previews, all six browser widths and missing-event rejection. Intercepted live test signals and checkout navigation. No live form submitted.
- **Decisions** — Vercel runtime logs mpf_promotion record stages and coarse utm_source labels (facebook, instagram, threads, tiktok, youtube, email, partner, qr, share, direct fallback). Only server records accepted signups. Counts can include repeat events. Ticketleap sets fee-inclusive prices, so no estimated totals or conditional free pass in search markup.
- **Open items** — Purchases and revenue require Ticketleap reporting. No production signup or post. No search ranking, indexing or external platform cache verification.
- **Next** — Phase 1I live. Wait for authorization before continuing.

## Repository activity

Updated on default-branch pushes, with a daily catch-up and manual run available in Actions. Keep phase notes above this section. Earlier entries remain in Git history.

<!-- friday:start -->
### Latest phase reference

- 2026-12-29 · [8660c5969d](https://github.com/pixelnation1/midwestpixelfest/commit/8660c5969dc5ccb92dac47a17642abd2bdd98d33) · <code>Phase 1I: promote the festival, improve search and track ticket handoffs</code>

### Recent changes, newest first

- 2026-12-29 · [8660c5969d](https://github.com/pixelnation1/midwestpixelfest/commit/8660c5969dc5ccb92dac47a17642abd2bdd98d33) · <code>Phase 1I: promote the festival, improve search and track ticket handoffs</code>
- 2026-12-29 · [53a5151af0](https://github.com/pixelnation1/midwestpixelfest/commit/53a5151af01cba71c5df915f575bf962394851b5) · <code>docs: record Phase 1H production verification [skip ci]</code>
- 2026-12-29 · [ed2c42461f](https://github.com/pixelnation1/midwestpixelfest/commit/ed2c42461ff79c2a5bfac772f28f7bbfc2fbc8ab) · <code>Phase 1H: connect attendee travel, family access, local stops and floor planning</code>
- 2026-12-29 · [1d4e067a37](https://github.com/pixelnation1/midwestpixelfest/commit/1d4e067a37eb2a62fdf27fa40f8931d3c1dbb27f) · <code>docs: record Phase 1G production verification [skip ci]</code>
- 2026-12-29 · [78f669a64e](https://github.com/pixelnation1/midwestpixelfest/commit/78f669a64e20b9f74b8829b8a404c19a447b6d08) · <code>Phase 1G: build weekend planner and refresh festival programming pages</code>
- 2026-12-29 · [41acb87250](https://github.com/pixelnation1/midwestpixelfest/commit/41acb87250d2c3885fb7c3df00313f94f25f74ab) · <code>docs: record Phase 1F production verification [skip ci]</code>
- 2026-12-29 · [8c11c0e4b7](https://github.com/pixelnation1/midwestpixelfest/commit/8c11c0e4b744afed86976d3a8a76e9beebcd72ff) · <code>Phase 1F: redesign guest lineup, talent inquiries and fan ticket paths</code>
- 2026-12-29 · [a20df49590](https://github.com/pixelnation1/midwestpixelfest/commit/a20df49590f8cb1a90dbcc3a0d147374f1e89632) · <code>docs: record Phase 1E production verification [skip ci]</code>
- 2026-12-29 · [b6977c6dc3](https://github.com/pixelnation1/midwestpixelfest/commit/b6977c6dc37006d58c5d7f5f6d20a10181ba1ef8) · <code>Phase 1E: compare sponsorships, streamline partner inquiries and track conversion events</code>
- 2026-12-29 · [bff1bc0a9c](https://github.com/pixelnation1/midwestpixelfest/commit/bff1bc0a9c9923a3bc36c1786c2610bca27711a7) · <code>docs: record Phase 1D production verification [skip ci]</code>
<!-- friday:end -->
