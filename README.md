# Midwest Pixel Fest

Official website for **Midwest Pixel Fest**, a gaming, cosplay, collectibles, and pop-culture convention in Emporia, Kansas.

- Production: https://midwestpixelfest.com
- Dates: October 16–17, 2027
- Organized by Midwest Pixel Fest as a standalone convention project.

## Local development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
```

Run locally without a database. See docs/forms-and-email.md for email setup and publication.

## Environment variables

Copy `.env.example` to `.env.local`. Never commit `.env.local` or real secrets.

**Never prefix secret keys with `NEXT_PUBLIC_`.** Anything with that prefix is exposed to the browser.

| Variable | Visibility | Required? | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Optional locally. Set in production. | Canonical origin. Defaults to `https://midwestpixelfest.com`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public | Optional | Public business inbox shown on Contact and Privacy. Not used to send mail. |
| `RESEND_API_KEY` | Server-only | Required for live inquiry email | Resend API key. Never use `NEXT_PUBLIC_`. |
| `FORM_FROM_EMAIL` | Server-only | Optional | From override. Default: `Midwest Pixel Fest <website@midwestpixelfest.com>`. |
| `CONTACT_NOTIFICATION_EMAIL` | Server-only | Optional | Inbox that receives inquiry notifications. Default: `hello@midwestpixelfest.com`. |

| `GOOGLE_SITE_VERIFICATION` | Server-only | Optional until Search Console is connected | HTML-tag `content` value only. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Public | Optional | GA4 ID (`G-…`). Scripts load only when set. |

Live forms require RESEND_API_KEY on the server. Keep keys out of source control.

### Google Search Console

Search Console is **not** connected until `GOOGLE_SITE_VERIFICATION` is set and the property is verified.

1. Open [Google Search Console](https://search.google.com/search-console).
2. Add a property for `https://midwestpixelfest.com`.
3. Choose a verification method (HTML tag is the one this site supports via env).
4. If using HTML tag verification, add `GOOGLE_SITE_VERIFICATION` in Vercel (the `content` value only, not the full meta tag).
5. Redeploy.
6. Submit `https://midwestpixelfest.com/sitemap.xml`.

Sitemap: https://midwestpixelfest.com/sitemap.xml  
Robots: https://midwestpixelfest.com/robots.txt

### Analytics (optional)

Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to a real `G-` measurement ID. GA4 loads with Next.js `afterInteractive` scripts only when that value is present. `trackEvent` is a no-op if GA is not configured.

### Tickets

Official checkout is `event.ticketUrl` in `src/lib/site.ts` (Ticketleap). All ticket CTAs read that value through `src/lib/tickets.ts`. Do not hardcode the Ticketleap URL in components. Leave `ticketUrl` null only to take public checkout offline.

### Contact inbox

`NEXT_PUBLIC_CONTACT_EMAIL` is the public business address shown on Contact and Privacy. Do not put a personal address there.

## Production checklist (manual)

Organizer access is handled separately. The website has no staff accounts.

- [ ] Submit the contact form and confirm a notification email arrives
- [ ] Submit a vendor inquiry and confirm the notification
- [ ] Verify a consented signup request arrives in the organizer inbox
- [ ] Confirm inquiry email subject, fields, and Reply-To
- [ ] Confirm GA4 events (`contact_submit`, `vendor_interest_submit`, `newsletter_signup`, `ticket_click`)
- [ ] Open https://midwestpixelfest.com/sitemap.xml
- [ ] Open https://midwestpixelfest.com/robots.txt
- [ ] Verify the domain in Google Search Console and submit the sitemap
- [ ] Confirm header and homepage Tickets CTAs open the official Ticketleap checkout URL

- [ ] Confirm old admin routes lead to the organizer information page
- [ ] Verify an authorized vendor test arrives with its application reference
