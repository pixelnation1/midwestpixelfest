# midwestpixelfest handoff

Use this file to resume work on `main`. Check the live branch before acting. A commit alone does not establish completion, test success or deployment.

## Phase notes

- **Current phase** — Phase 1A, public accuracy and trust, 2026-12-29.
- **Completed** — Organizer confirmed Webb Hall, ESU Memorial Union. Updated attendee, vendor, guest and press information, event schema, invoice summaries, venue news, directions, ticket fee disclosures and links. Preserved original news URLs and fixed date handling. Cleaned up lint issues.
- **Checks** — Production build, lint and 80 tests passed locally. Checked 52 public routes and the homepage and ticket links in Chromium at 1440 and 390 px, including mobile menu. No transactions or real submissions.
- **Deployment** — Production revision 1b008ac and automated handoff f350a5c reached READY. Live crawl verified 52 routes, plus desktop and mobile home, travel, ticket, news, vendor, sponsor and guest checks. Follow-up fixes a 320 px marketplace image overflow. Rebuilt and retested home, menu and tickets at 320 and 768 px locally.
- **Decisions / open items** — No changes to external Ticketleap settings, payments or contractual terms. Verify organizer refund/transfer terms and recheck fees if pricing changes. Event parking, access routes, final floor plan and daily hours remain separate from venue confirmation.
- **Next** — Verify final narrow-screen patch on production. Hold Phase 1B until requested.

## Repository activity

Updated on default-branch pushes, with a daily catch-up and manual run available in Actions. Keep phase notes above this section. Earlier entries remain in Git history.

<!-- friday:start -->
### Latest phase reference

- 2026-12-29 · [1bdca821e4](https://github.com/pixelnation1/midwestpixelfest/commit/1bdca821e482ffa82243fc5c6b7515be5210ef45) · <code>Phase 1A: keep marketplace photo within narrow phone screens and record production checks</code>

### Recent changes, newest first

- 2026-12-29 · [1bdca821e4](https://github.com/pixelnation1/midwestpixelfest/commit/1bdca821e482ffa82243fc5c6b7515be5210ef45) · <code>Phase 1A: keep marketplace photo within narrow phone screens and record production checks</code>
- 2026-12-29 · [1b008ac32c](https://github.com/pixelnation1/midwestpixelfest/commit/1b008ac32c95cef10a2b50963620e880eacc0940) · <code>Phase 1A: confirm Webb Hall and align admission, travel, news and exhibitor information</code>
- 2026-11-14 · [e84b653c81](https://github.com/pixelnation1/midwestpixelfest/commit/e84b653c819c25a40c4f880b2f8218b1b020a0a5) · <code>Open vendor applications and update recruitment messaging</code>
- 2026-11-10 · [ba4e595954](https://github.com/pixelnation1/midwestpixelfest/commit/ba4e5959541c6f7193febb25456f4926fbf8de39) · <code>Expand costume prop safety guide with vendor rules and FAQs</code>
- 2026-11-10 · [c3d19cb0bb](https://github.com/pixelnation1/midwestpixelfest/commit/c3d19cb0bba2a2e624eebd1bf5ea7357fe46209a) · <code>Build press credential guide and add media information to Info navigation</code>
- 2026-11-10 · [58ac118f99](https://github.com/pixelnation1/midwestpixelfest/commit/58ac118f990a8dc349087e975c71c5099c9f45c0) · <code>Add hotels guide with local lodging and pending event rate announcements</code>
- 2026-11-10 · [5a499793a0](https://github.com/pixelnation1/midwestpixelfest/commit/5a499793a05b8e9dffcf3c5027454861fd096b88) · <code>Add comic and TCG grading guide with provider announcements pending</code>
- 2026-11-10 · [cc70c45a8f](https://github.com/pixelnation1/midwestpixelfest/commit/cc70c45a8fdab2abfbba5805ea89169a4cf55bb1) · <code>Rebuild autograph and photo-op page as a professional attendee guide</code>
- 2026-11-10 · [86ce68156a](https://github.com/pixelnation1/midwestpixelfest/commit/86ce68156a3f76e0aef7bfffd4606db5c76bc7af) · <code>Show varied cosplay characters in homepage photography</code>
- 2026-11-10 · [7e744d29eb](https://github.com/pixelnation1/midwestpixelfest/commit/7e744d29eb6b0709b1a5073830715d255cad0152) · <code>Use authentic MTG match and convention cosplay photography</code>
<!-- friday:end -->
