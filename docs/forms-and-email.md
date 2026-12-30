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
