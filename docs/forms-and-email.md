# Festival operations after Phase 1M

The website uses no database. The organizer inbox is the record of incoming requests. Keep backups under the team's normal mailbox retention policy. The old staff console is retired. No existing private data was copied or deleted.

## Receive applications

Set RESEND_API_KEY on the server and use a verified sending domain. FORM_FROM_EMAIL and CONTACT_NOTIFICATION_EMAIL override the defaults in src/lib/forms/mail-addresses.ts. The default destination is hello@midwestpixelfest.com. Redeploy after configuration changes. Verify with an authorized test and check the actual inbox and reply address. A provider acceptance ID does not prove inbox delivery.

When delivery fails, the visitor can retry or use the displayed contact details. Vendor and sponsor pages offer draft emails when delivery is unconfigured. Visitors must send those drafts themselves.

Search the mailbox by reference or applicant address before processing a repeat request. Record status and follow-up privately in the existing Command Center as needed. There is no automatic website sync. Check space, payment and availability before confirming any reservation. Ticketleap handles ticket purchases separately. Process update requests manually with consent and honor opt-outs.

## Publish approved content

1. Confirm permission to publish names, links, images and times. Keep applications, private notes, contact details and credentials out of the repository.
2. Place cleared logos and maps under public/festival/ and use paths beginning with /festival/.
3. Edit src/content/festival.ts. Use exhibitors for booths, partners for sponsors, appearances for guest experiences, authors for invited authors, competitions for tournaments, sessions for schedule entries and maps for floor plans. Follow the imported types and use stable unique IDs. Review existing static guest and sponsor profiles to avoid duplicates.
4. Run npm test, npm run lint and npm run build. Check the affected pages at phone and desktop widths. Merge to main and confirm the production deployment and links. Remove outdated entries through the same review process.

## Convention day guide

The /floor-map guide and /schedule planner share saved IDs in the visitor's current browser. No account or database is involved. The offline text download is a snapshot. Download again after changes. The next-start link uses the device clock converted to Emporia time and appears only for timed programming on that date.

Publish only organizer-approved PNG, JPEG or WebP plans in public/festival. Add each plan to maps in src/content/festival.ts with a stable id, descriptive title, accessible alt_text, description, updated_at, image_url and pins. Images in public are directly accessible. Keep drafts out of the repository.

For each pin use a stable id and matching map_id, a category from FLOOR_PIN_CATEGORIES, percentage coordinates measured from the upper left, a descriptive label, visibility and the verified location details. Only visible matching pins with coordinates in the range 0–100 are displayed. The underlying artwork must also be safe to publish. Keep location and exhibitor links current. Test the marker and its copied link on mobile and desktop before sharing or printing it. Removing the map restores the guide alone.
