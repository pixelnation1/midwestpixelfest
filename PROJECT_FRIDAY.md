# midwestpixelfest handoff

Use this file to resume work on `main`. Check the live branch before acting. A commit alone does not establish completion, test success or deployment.

## Phase notes

- **Current phase** — Phase 1M, database-free festival website, 2026-12-29.
- **Completed** — Removed database clients and staff console. Forms use server-side email with provider acceptance checks and retry guidance. Public directories, appearances, schedule, maps and tournaments use approved files. Preserved Phase 1L calculators and email drafts.
- **Checks** — Build, lint and 116 tests passed. Local Chromium at six widths from 320 to 1440 px. Three vendor and six sponsor scenarios with simulated delivery. Contact rejection, retained answers and retry verified at 390 and 1440 px.
- **Deployment** — Vercel 89680e0 and 76edd6c READY. Production Chromium passed at 320, 390, 768, 900, 1024 and 1440 px including online vendor and sponsor forms, public pages and legacy admin redirects. PDF and QR verified at 390 and 1440 px. Checked 51 sitemap pages and 13 social previews. No error logs on either Phase 1M deployment during verification.
- **Decisions** — Keep Ticketleap and the private Command Center separate. Use docs/forms-and-email.md. Confirm capacity manually. Publish only approved records.
- **Open items** — No legacy records migrated. Live contact form submitted once at 390 px. Confirmed matching test marker and recipient in the festival Outlook Inbox on Dec 29 at 8:43 PM Central.
- **Next** — Phase 1M verified. Ready for Phase 1N. Simulated panel, cosplay, guest and update request email flows passed at 390 and 1440 px.

## Repository activity

Updated on default-branch pushes, with a daily catch-up and manual run available in Actions. Keep phase notes above this section. Earlier entries remain in Git history.

<!-- friday:start -->
### Latest phase reference

- 2026-12-29 · [89680e0ab1](https://github.com/pixelnation1/midwestpixelfest/commit/89680e0ab13e7fc2890b80f33c860f47606577c7) · <code>Phase 1M: run the festival website from reviewed files and email without database dependencies</code>

### Recent changes, newest first

- 2026-12-29 · [89680e0ab1](https://github.com/pixelnation1/midwestpixelfest/commit/89680e0ab13e7fc2890b80f33c860f47606577c7) · <code>Phase 1M: run the festival website from reviewed files and email without database dependencies</code>
- 2026-12-29 · [158b219e17](https://github.com/pixelnation1/midwestpixelfest/commit/158b219e17ba1cc3f01019ff163346e5829ce6db) · <code>docs: record Phase 1L verification and database blocker [skip ci]</code>
- 2026-12-29 · [973ce5c827](https://github.com/pixelnation1/midwestpixelfest/commit/973ce5c827b7dd1a3392409d91f3a3a914e55fd6) · <code>Phase 1L: add exhibitor budgets, sponsor benefit finder, prospectus and intake fallback</code>
- 2026-12-29 · [ad572ccc0a](https://github.com/pixelnation1/midwestpixelfest/commit/ad572ccc0ab44bfeea7af155b85a4b46f6884166) · <code>docs: record Phase 1K production verification [skip ci]</code>
- 2026-12-29 · [a667ee7bae](https://github.com/pixelnation1/midwestpixelfest/commit/a667ee7bae5e2f8c6c587a7a0f1068756309ff56) · <code>Phase 1K: compare admission costs, share group estimates and track Ticketleap handoffs</code>
- 2026-12-29 · [d19c36351d](https://github.com/pixelnation1/midwestpixelfest/commit/d19c36351db5380032d4648696f9277f7fe036b9) · <code>docs: record Phase 1J production verification [skip ci]</code>
- 2026-12-29 · [9a013e6ace](https://github.com/pixelnation1/midwestpixelfest/commit/9a013e6ace1267a6d86dab3fe4fd0e3aab6b6192) · <code>Phase 1J: publish festival press kit, organizer profile, sponsor recognition and calendar</code>
- 2026-12-29 · [7aa6f7e8b2](https://github.com/pixelnation1/midwestpixelfest/commit/7aa6f7e8b25c286bf4e049b05c77a30db2cb6c93) · <code>docs: record Phase 1I production verification [skip ci]</code>
- 2026-12-29 · [8660c5969d](https://github.com/pixelnation1/midwestpixelfest/commit/8660c5969dc5ccb92dac47a17642abd2bdd98d33) · <code>Phase 1I: promote the festival, improve search and track ticket handoffs</code>
- 2026-12-29 · [53a5151af0](https://github.com/pixelnation1/midwestpixelfest/commit/53a5151af01cba71c5df915f575bf962394851b5) · <code>docs: record Phase 1H production verification [skip ci]</code>
<!-- friday:end -->
