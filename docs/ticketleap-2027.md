# Ticketleap event description draft

Join us October 16–17, 2027, for Midwest Pixel Fest in Emporia, Kansas. Bring your best cosplay, dig through a vendor’s collection for that missing card or challenge a friend in the arcade. We’ll be in Webb Hall at Emporia State University’s Memorial Union, 1331 Market St.

Coming both days? Weekend admission is $30, saving $5 over two single-day passes. Saturday is $20 and Sunday is $15 before fees. Ticketleap adds service fees and a 3% online transaction fee to paid orders.

Kids 12 and under attend free with a paid adult. Please add one free Kids 12 & Under ticket for each child.

Tournament registration is separate. Guest autographs and photos may cost extra. Find announcements and travel information at https://midwestpixelfest.com or contact hello@midwestpixelfest.com with ticket questions.

## Internal launch checklist

The public picker showed $31.60 weekend, $21.40 Saturday, $16.30 Sunday and $0 for kids on Dec 30, 2026. Paid orders incur a separate 3% online fee. Recheck the Ticketleap listing whenever pricing changes, including its date, description, Webb Hall address, cutoff and pass limits. Prices on the site are estimates. Checkout runs on Ticketleap.

Use links like https://midwestpixelfest.com/tickets?utm_source=facebook&utm_campaign=launch#compare and https://midwestpixelfest.com/tickets?utm_source=partner&utm_campaign=vendor#compare for campaigns. Use only source and campaign names listed in src/lib/promotion.ts. Never use personal identifiers. Shared quantities live in the URL fragment. Session labels are kept in the current browser tab where available.

Look for mpf_promotion in Vercel logs. Compare ticket_page, group_plan, plan_opened and ticketleap_click by source and campaign. These are event counts, not unique buyers. Use Ticketleap order reports for sales. No inventory is held by the planner.
