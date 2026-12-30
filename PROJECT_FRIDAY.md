# midwestpixelfest handoff

Use this file to resume work on `main`. Check the live branch before acting. A commit alone does not establish completion, test success or deployment.

## Phase notes

- **Current phase** — Phase 1N, interactive floor map and convention-day tools, 2026-12-29.
- **Completed** — Searchable activities and services, shared schedule picks, Central-time next start, venue directions and downloadable text plan. Approved map mode supports location links, floor plan download and visibility checks. Publication guidance in docs/forms-and-email.md.
- **Checks** — Build, lint and 118 tests passed. Local Chromium at 320, 390, 768, 900, 1024 and 1440 px for filtering, saves, reload and download. Isolated sample maps at 390 and 1440 px verified zoom, search, visibility, copied pin links and reset. No test data published.
- **Deployment** — Vercel df8ded8 and be91330 READY. Production Chromium checks passed at all six widths, including search, planner saves, downloads, removal and reload. Verified 17 guide links, 51 sitemap pages and 13 social previews. No runtime errors logged on either deployment during verification. Local blocked-storage download and navigation passed at 320 and 1440 px.
- **Decisions** — Retain Phase 1M email intake, Ticketleap and separate private operations. No database. Picks stay in the visitor's browser. Downloads are snapshots.
- **Open items** — No approved booth plan or exact assignments available. The guide remains usable until approved maps are added. Daily hours and timed sessions require organizer confirmation.
- **Next** — Publish approved maps and booth pins when available. Repeat pin and link tests on the final artwork.

## Repository activity

Updated on default-branch pushes, with a daily catch-up and manual run available in Actions. Keep phase notes above this section. Earlier entries remain in Git history.

<!-- friday:start -->
### Latest phase reference

- 2026-12-29 · [df8ded8e96](https://github.com/pixelnation1/midwestpixelfest/commit/df8ded8e966958ee474149f34d3db96d9008fb2b) · <code>Phase 1N: connect the interactive floor map, weekend picks and offline day guide</code>

### Recent changes, newest first

- 2026-12-29 · [df8ded8e96](https://github.com/pixelnation1/midwestpixelfest/commit/df8ded8e966958ee474149f34d3db96d9008fb2b) · <code>Phase 1N: connect the interactive floor map, weekend picks and offline day guide</code>
- 2026-12-29 · [694a1a2685](https://github.com/pixelnation1/midwestpixelfest/commit/694a1a268562eabae6f1829899385f622444a2f9) · <code>docs: record Phase 1M live contact form inbox verification [skip ci]</code>
- 2026-12-29 · [0dd01dfd28](https://github.com/pixelnation1/midwestpixelfest/commit/0dd01dfd284c5def0c9ffab392c5f4556950beed) · <code>docs: record Phase 1M production verification [skip ci]</code>
- 2026-12-29 · [89680e0ab1](https://github.com/pixelnation1/midwestpixelfest/commit/89680e0ab13e7fc2890b80f33c860f47606577c7) · <code>Phase 1M: run the festival website from reviewed files and email without database dependencies</code>
- 2026-12-29 · [158b219e17](https://github.com/pixelnation1/midwestpixelfest/commit/158b219e17ba1cc3f01019ff163346e5829ce6db) · <code>docs: record Phase 1L verification and database blocker [skip ci]</code>
- 2026-12-29 · [973ce5c827](https://github.com/pixelnation1/midwestpixelfest/commit/973ce5c827b7dd1a3392409d91f3a3a914e55fd6) · <code>Phase 1L: add exhibitor budgets, sponsor benefit finder, prospectus and intake fallback</code>
- 2026-12-29 · [ad572ccc0a](https://github.com/pixelnation1/midwestpixelfest/commit/ad572ccc0ab44bfeea7af155b85a4b46f6884166) · <code>docs: record Phase 1K production verification [skip ci]</code>
- 2026-12-29 · [a667ee7bae](https://github.com/pixelnation1/midwestpixelfest/commit/a667ee7bae5e2f8c6c587a7a0f1068756309ff56) · <code>Phase 1K: compare admission costs, share group estimates and track Ticketleap handoffs</code>
- 2026-12-29 · [d19c36351d](https://github.com/pixelnation1/midwestpixelfest/commit/d19c36351db5380032d4648696f9277f7fe036b9) · <code>docs: record Phase 1J production verification [skip ci]</code>
- 2026-12-29 · [9a013e6ace](https://github.com/pixelnation1/midwestpixelfest/commit/9a013e6ace1267a6d86dab3fe4fd0e3aab6b6192) · <code>Phase 1J: publish festival press kit, organizer profile, sponsor recognition and calendar</code>
<!-- friday:end -->
